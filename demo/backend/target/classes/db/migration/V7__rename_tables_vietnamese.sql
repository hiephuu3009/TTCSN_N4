-- Rename only the application tables. Preserve data, columns, keys and Flyway history.
RENAME TABLE
    users TO NGUOIDUNG,
    seeker_profiles TO UNGVIEN,
    employer_profiles TO NHATUYENDUNG,
    jobs TO TINTUYENDUNG,
    applications TO UNGTUYEN,
    cvs TO CV,
    saved_jobs TO VIECLAMDALUU,
    notifications TO THONGBAO,
    application_histories TO LICHSUUNGTUYEN,
    categories TO DANHMUC,
    audit_logs TO NHATKYQUANTRI,
    chat_sessions TO PHIENHOITHOAI,
    chat_messages TO TINNHAN;
