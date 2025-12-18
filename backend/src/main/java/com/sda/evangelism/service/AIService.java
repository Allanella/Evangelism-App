package com.sda.evangelism.service;

import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class AIService {
    
    /**
     * Prioritize follow-up tasks based on engagement, time since contact, and conversion probability
     */
    public List<Map<String, Object>> prioritizeFollowups(List<Map<String, Object>> leads) {
        leads.sort((a, b) -> {
            Double scoreA = calculatePrioritizationScore(a);
            Double scoreB = calculatePrioritizationScore(b);
            return scoreB.compareTo(scoreA);
        });
        return leads;
    }
    
    private Double calculatePrioritizationScore(Map<String, Object> lead) {
        Double engagementLevel = (Double) lead.getOrDefault("engagementLevel", 0.0);
        Integer daysSinceContact = (Integer) lead.getOrDefault("daysSinceContact", 0);
        
        // Score formula: engagement * 0.6 + recency_factor * 0.4
        Double recencyFactor = Math.min(daysSinceContact / 14.0, 1.0); // Max 14 days
        Double score = (engagementLevel * 0.6) + (recencyFactor * 0.4);
        
        // Penalty for very old contacts
        if (daysSinceContact > 30) {
            score *= 0.7;
        }
        
        return score;
    }
    
    /**
     * Generate suggested caption for monthly journal photos
     */
    public String suggestPhotoCaption(String context) {
        List<String> suggestions = Arrays.asList(
            "Blessed with great attendance and fellowship",
            "Members engaged in deep Bible study discussion",
            "Powerful testimony of spiritual transformation",
            "Outreach team preparing for community service",
            "Cell celebrating baptism of new member",
            "Prayer circle for special needs in community",
            "Children engaged in faith-based activities",
            "Weekly report submission time with leadership"
        );
        
        // Return random suggestion - in production, use ML model
        return suggestions.get(new Random().nextInt(suggestions.size()));
    }
    
    /**
     * Generate follow-up SMS template based on follow-up type
     */
    public String generateFollowupTemplate(String followupType, String leadName) {
        Map<String, String> templates = new HashMap<>();
        templates.put("first_contact", 
            "Hello " + leadName + ", we would love to have you join us for Bible study! " +
            "Would you be interested? Reply YES to learn more.");
        templates.put("after_study", 
            "Hi " + leadName + ", thank you for joining our Bible study! " +
            "What did you think? Do you have any questions?");
        templates.put("before_baptism",
            "Dear " + leadName + ", your baptism date is confirmed! " +
            "We're excited to welcome you into God's family. See you soon!");
        templates.put("post_baptism",
            "Welcome " + leadName + "! We're thrilled to have you as part of our church family. " +
            "Join us for our next meeting!");
        
        return templates.getOrDefault(followupType, "Hello " + leadName + 
            ", we wanted to check in with you. How are you doing?");
    }
    
    /**
     * Predict conversion probability for a lead
     */
    public Double predictConversionProbability(Map<String, Object> leadData) {
        // Simplified ML model - in production use actual ML models
        Double engagementLevel = (Double) leadData.getOrDefault("engagementLevel", 0.0);
        Integer studiesCompleted = (Integer) leadData.getOrDefault("studiesCompleted", 0);
        Boolean attendedMeeting = (Boolean) leadData.getOrDefault("attendedMeeting", false);
        
        Double probability = 0.3; // Base probability
        probability += engagementLevel * 0.4;
        probability += (studiesCompleted / 10.0) * 0.2;
        probability += (attendedMeeting ? 0.1 : 0.0);
        
        return Math.min(probability, 1.0);
    }
}
