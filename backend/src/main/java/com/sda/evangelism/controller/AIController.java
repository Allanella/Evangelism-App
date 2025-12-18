package com.sda.evangelism.controller;

import com.sda.evangelism.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin
public class AIController {
    
    @Autowired
    private AIService aiService;
    
    @PostMapping("/prioritize-followups")
    public ResponseEntity<List<Map<String, Object>>> prioritizeFollowups(
            @RequestBody List<Map<String, Object>> leads) {
        List<Map<String, Object>> prioritized = aiService.prioritizeFollowups(leads);
        return ResponseEntity.ok(prioritized);
    }
    
    @GetMapping("/caption-suggestion")
    public ResponseEntity<Map<String, String>> suggestCaption(
            @RequestParam String context) {
        String caption = aiService.suggestPhotoCaption(context);
        Map<String, String> response = new HashMap<>();
        response.put("suggestion", caption);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/followup-template")
    public ResponseEntity<Map<String, String>> generateTemplate(
            @RequestParam String type,
            @RequestParam String name) {
        String template = aiService.generateFollowupTemplate(type, name);
        Map<String, String> response = new HashMap<>();
        response.put("template", template);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/predict-conversion")
    public ResponseEntity<Map<String, Double>> predictConversion(
            @RequestBody Map<String, Object> leadData) {
        Double probability = aiService.predictConversionProbability(leadData);
        Map<String, Double> response = new HashMap<>();
        response.put("probability", probability);
        return ResponseEntity.ok(response);
    }
}
