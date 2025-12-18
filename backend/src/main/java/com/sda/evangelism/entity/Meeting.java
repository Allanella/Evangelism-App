package com.sda.evangelism.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "meetings")
public class Meeting {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;
    
    @ManyToOne
    @JoinColumn(name = "cell_id", nullable = false)
    private Cell cell;
    
    @Column(nullable = false)
    private LocalDate meetingDate;
    
    private Integer attendanceCount;
    
    private String topic;
    
    @Column(length = 1000)
    private String notes;
    
    @Column(length = 1000)
    private String prayerRequests;
    
    private Integer newVisitors;
    
    private Integer bibleStudiesHeld;
    
    @ManyToOne
    @JoinColumn(name = "recorded_by")
    private User recordedBy;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    public String getId() {
        return id;
    }
    
    public void setId(String id) {
        this.id = id;
    }
    
    public Cell getCell() {
        return cell;
    }
    
    public void setCell(Cell cell) {
        this.cell = cell;
    }
    
    public LocalDate getMeetingDate() {
        return meetingDate;
    }
    
    public void setMeetingDate(LocalDate meetingDate) {
        this.meetingDate = meetingDate;
    }
    
    public Integer getAttendanceCount() {
        return attendanceCount;
    }
    
    public void setAttendanceCount(Integer attendanceCount) {
        this.attendanceCount = attendanceCount;
    }
    
    public String getTopic() {
        return topic;
    }
    
    public void setTopic(String topic) {
        this.topic = topic;
    }
    
    public String getNotes() {
        return notes;
    }
    
    public void setNotes(String notes) {
        this.notes = notes;
    }
    
    public String getPrayerRequests() {
        return prayerRequests;
    }
    
    public void setPrayerRequests(String prayerRequests) {
        this.prayerRequests = prayerRequests;
    }
    
    public Integer getNewVisitors() {
        return newVisitors;
    }
    
    public void setNewVisitors(Integer newVisitors) {
        this.newVisitors = newVisitors;
    }
    
    public Integer getBibleStudiesHeld() {
        return bibleStudiesHeld;
    }
    
    public void setBibleStudiesHeld(Integer bibleStudiesHeld) {
        this.bibleStudiesHeld = bibleStudiesHeld;
    }
    
    public User getRecordedBy() {
        return recordedBy;
    }
    
    public void setRecordedBy(User recordedBy) {
        this.recordedBy = recordedBy;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
