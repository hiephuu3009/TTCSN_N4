package com.jobweb.modules.storage;

import com.jobweb.common.AppException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@Service
public class LocalStorageService implements StorageService {

    private static final Logger log = LoggerFactory.getLogger(LocalStorageService.class);

    public static final long MAX_IMAGE_SIZE_BYTES = 3L * 1024 * 1024; // 3MB
    public static final long MAX_CV_SIZE_BYTES = 5L * 1024 * 1024; // 5MB
    private static final String PUBLIC_PREFIX = "/uploads/";

    private static final Set<String> ALLOWED_IMAGE_MIMES = Set.of(
            "image/jpeg",
            "image/jpg",
            "image/png",
            "image/webp"
    );

    private static final Map<String, String> ALLOWED_CV_MIMES = Map.of(
            "application/pdf", "pdf",
            "application/msword", "doc",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "docx"
    );

    private final Path uploadRoot;

    public LocalStorageService(@Value("${app.storage.upload-dir:./uploads}") String uploadDir) {
        this.uploadRoot = Paths.get(uploadDir).toAbsolutePath().normalize();
    }

    @Override
    public String storeImage(MultipartFile file, String subDir, String oldFileUrl) {
        if (file == null || file.isEmpty()) {
            throw AppException.badRequest("Vui lòng chọn tệp ảnh để tải lên.");
        }

        if (file.getSize() > MAX_IMAGE_SIZE_BYTES) {
            throw AppException.badRequest("Kích thước ảnh không được vượt quá 3MB.");
        }

        String contentType = file.getContentType();
        if (!StringUtils.hasText(contentType) || !ALLOWED_IMAGE_MIMES.contains(contentType.toLowerCase())) {
            throw AppException.badRequest("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP.");
        }

        String detectedExt = detectImageExtensionByMagicBytes(file);
        if (detectedExt == null) {
            throw AppException.badRequest(
                    "Nội dung tệp không hợp lệ (không khớp chữ ký ảnh JPG/PNG/WebP)."
            );
        }

        String safeSubDir = sanitizeSubDir(subDir);
        Path targetDir = uploadRoot.resolve(safeSubDir).normalize();
        if (!targetDir.startsWith(uploadRoot)) {
            throw AppException.badRequest("Thư mục lưu trữ không hợp lệ.");
        }

        String filename = UUID.randomUUID() + "." + detectedExt;
        Path targetFile = targetDir.resolve(filename).normalize();
        if (!targetFile.startsWith(targetDir)) {
            throw AppException.badRequest("Tên tệp không hợp lệ.");
        }

        try {
            Files.createDirectories(targetDir);
            try (InputStream in = file.getInputStream()) {
                Files.copy(in, targetFile, StandardCopyOption.REPLACE_EXISTING);
            }
        } catch (IOException ex) {
            log.error("Failed to store uploaded image", ex);
            throw AppException.badRequest("Không thể lưu tệp ảnh lên máy chủ.");
        }

        if (StringUtils.hasText(oldFileUrl)) {
            deleteFile(oldFileUrl);
        }

        return PUBLIC_PREFIX + safeSubDir + "/" + filename;
    }

    @Override
    public String storeCvDocument(MultipartFile file, String subDir, String oldFileUrl) {
        if (file == null || file.isEmpty()) {
            throw AppException.badRequest("Vui lòng chọn tệp CV để tải lên.");
        }

        if (file.getSize() > MAX_CV_SIZE_BYTES) {
            throw AppException.badRequest("Kích thước tệp CV không được vượt quá 5MB.");
        }

        String contentType = file.getContentType();
        String expectedExt = StringUtils.hasText(contentType)
                ? ALLOWED_CV_MIMES.get(contentType.toLowerCase())
                : null;
        if (expectedExt == null) {
            throw AppException.badRequest("Chỉ chấp nhận tệp CV định dạng PDF, DOC hoặc DOCX.");
        }

        String detectedExt = detectCvExtensionByMagicBytes(file);
        if (detectedExt == null || !detectedExt.equals(expectedExt)) {
            throw AppException.badRequest(
                    "Nội dung tệp không hợp lệ (không khớp chữ ký tệp PDF/DOC/DOCX)."
            );
        }

        String safeSubDir = sanitizeSubDir(subDir);
        Path targetDir = uploadRoot.resolve(safeSubDir).normalize();
        if (!targetDir.startsWith(uploadRoot)) {
            throw AppException.badRequest("Thư mục lưu trữ không hợp lệ.");
        }

        String filename = UUID.randomUUID() + "." + detectedExt;
        Path targetFile = targetDir.resolve(filename).normalize();
        if (!targetFile.startsWith(targetDir)) {
            throw AppException.badRequest("Tên tệp không hợp lệ.");
        }

        try {
            Files.createDirectories(targetDir);
            try (InputStream in = file.getInputStream()) {
                Files.copy(in, targetFile, StandardCopyOption.REPLACE_EXISTING);
            }
        } catch (IOException ex) {
            log.error("Failed to store uploaded CV document", ex);
            throw AppException.badRequest("Không thể lưu tệp CV lên máy chủ.");
        }

        if (StringUtils.hasText(oldFileUrl)) {
            deleteFile(oldFileUrl);
        }

        return PUBLIC_PREFIX + safeSubDir + "/" + filename;
    }

    @Override
    public void deleteFile(String fileUrl) {
        if (!StringUtils.hasText(fileUrl) || !fileUrl.startsWith(PUBLIC_PREFIX)) {
            return;
        }
        String relative = fileUrl.substring(PUBLIC_PREFIX.length());
        Path target = uploadRoot.resolve(relative).normalize();
        if (!target.startsWith(uploadRoot)) {
            return;
        }
        try {
            Files.deleteIfExists(target);
        } catch (IOException ex) {
            log.warn("Could not delete old file {}: {}", target, ex.getMessage());
        }
    }

    /**
     * Verify actual file signature (Magic Bytes):
     * - JPEG: FF D8 FF
     * - PNG : 89 50 4E 47 0D 0A 1A 0A
     * - WebP: 52 49 46 46 (RIFF) .... 57 45 42 50 (WEBP)
     */
    private String detectImageExtensionByMagicBytes(MultipartFile file) {
        byte[] header = new byte[12];
        int bytesRead;
        try (InputStream in = file.getInputStream()) {
            bytesRead = in.readNBytes(header, 0, header.length);
        } catch (IOException ex) {
            return null;
        }

        if (bytesRead >= 3
                && (header[0] & 0xFF) == 0xFF
                && (header[1] & 0xFF) == 0xD8
                && (header[2] & 0xFF) == 0xFF) {
            return "jpg";
        }

        if (bytesRead >= 8
                && (header[0] & 0xFF) == 0x89
                && header[1] == 0x50
                && header[2] == 0x4E
                && header[3] == 0x47
                && header[4] == 0x0D
                && header[5] == 0x0A
                && header[6] == 0x1A
                && header[7] == 0x0A) {
            return "png";
        }

        if (bytesRead >= 12
                && header[0] == 'R' && header[1] == 'I' && header[2] == 'F' && header[3] == 'F'
                && header[8] == 'W' && header[9] == 'E' && header[10] == 'B' && header[11] == 'P') {
            return "webp";
        }

        return null;
    }

    /**
     * Verify actual CV document signature (Magic Bytes):
     * - PDF : 25 50 44 46 2D (%PDF-)
     * - DOC : D0 CF 11 E0 A1 B1 1A E1 (OLE2 Compound Binary)
     * - DOCX: 50 4B 03 04 (PK.. OOXML ZIP archive)
     */
    private String detectCvExtensionByMagicBytes(MultipartFile file) {
        byte[] header = new byte[8];
        int bytesRead;
        try (InputStream in = file.getInputStream()) {
            bytesRead = in.readNBytes(header, 0, header.length);
        } catch (IOException ex) {
            return null;
        }

        if (bytesRead >= 5
                && header[0] == 0x25
                && header[1] == 0x50
                && header[2] == 0x44
                && header[3] == 0x46
                && header[4] == 0x2D) {
            return "pdf";
        }

        if (bytesRead >= 8
                && (header[0] & 0xFF) == 0xD0
                && (header[1] & 0xFF) == 0xCF
                && (header[2] & 0xFF) == 0x11
                && (header[3] & 0xFF) == 0xE0
                && (header[4] & 0xFF) == 0xA1
                && (header[5] & 0xFF) == 0xB1
                && (header[6] & 0xFF) == 0x1A
                && (header[7] & 0xFF) == 0xE1) {
            return "doc";
        }

        if (bytesRead >= 4
                && header[0] == 0x50
                && header[1] == 0x4B
                && header[2] == 0x03
                && header[3] == 0x04) {
            return "docx";
        }

        return null;
    }

    private String sanitizeSubDir(String subDir) {
        if (!StringUtils.hasText(subDir)) {
            return "misc";
        }
        String cleaned = subDir.trim().replaceAll("[^a-zA-Z0-9_-]", "");
        return cleaned.isEmpty() ? "misc" : cleaned;
    }

    public Path getUploadRoot() {
        return uploadRoot;
    }
}
