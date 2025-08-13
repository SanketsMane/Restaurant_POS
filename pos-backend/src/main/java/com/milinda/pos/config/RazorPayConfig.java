package com.milinda.pos.config;

import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConfigurationProperties(prefix = "razorpay")
public class RazorPayConfig {

    // Getters and setters
    private String keyId;
    private String keySecret;
    
    private static String staticKeySecret;

    public String getKeySecret() {
        return keySecret;
    }
    
    public static String getStaticKeySecret() {
        return staticKeySecret;
    }

    @Bean
    public RazorpayClient razorpayClient() throws RazorpayException {
        return new RazorpayClient(keyId, keySecret);
    }

    public void setKeyId(String keyId) {
        this.keyId = keyId;
    }

    public void setKeySecret(String keySecret) {
        this.keySecret = keySecret;
        staticKeySecret = keySecret;
    }
}
