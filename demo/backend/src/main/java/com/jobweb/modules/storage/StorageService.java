package com.jobweb.modules.storage;

import org.springframework.web.multipart.MultipartFile;

public interface StorageService {

    /**
     * Store an image (JPG, PNG, WebP, max 3MB) with MIME + Magic Bytes verification,
     * UUID filename generation, and automatic cleanup of the previous file.
     *
     * @param file       uploaded image file
     * @param subDir     subdirectory inside upload root (e.g. "avatars", "logos")
     * @param oldFileUrl existing file URL to remove on success (optional)
     * @return public URL path (e.g. "/uploads/avatars/<uuid>.png")
     */
    String storeImage(MultipartFile file, String subDir, String oldFileUrl);

    /**
     * Store a CV document (PDF, DOC, DOCX, max 5MB) with MIME + Magic Bytes verification,
     * UUID filename generation, and automatic cleanup of the previous file.
     *
     * @param file       uploaded document file
     * @param subDir     subdirectory inside upload root (e.g. "cvs")
     * @param oldFileUrl existing file URL to remove on success (optional)
     * @return public URL path (e.g. "/uploads/cvs/<uuid>.pdf")
     */
    String storeCvDocument(MultipartFile file, String subDir, String oldFileUrl);

    /**
     * Safely delete a previously uploaded file by its public "/uploads/..." URL.
     *
     * @param fileUrl public URL path
     */
    void deleteFile(String fileUrl);
}
