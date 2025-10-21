package com.hotel.controller;

import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.util.StreamUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Controller
public class SpaController {
    
    // Forward all non-API, non-h2-console, non-static requests to React SPA
    @GetMapping(value = {"/{path:^(?!api|h2-console|static).*$}", "/{path:^(?!api|h2-console|static).*$}/**"})
    @ResponseBody
    public ResponseEntity<String> forward() throws IOException {
        return serveIndexHtml();
    }
    
    @GetMapping("/")
    @ResponseBody
    public ResponseEntity<String> index() throws IOException {
        return serveIndexHtml();
    }
    
    private ResponseEntity<String> serveIndexHtml() throws IOException {
        Resource resource = new ClassPathResource("static/index.html");
        String html = StreamUtils.copyToString(resource.getInputStream(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(html);
    }
}

