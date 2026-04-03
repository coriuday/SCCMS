package com.sccms;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class SccmsApplication {

    public static void main(String[] args) {
        SpringApplication.run(SccmsApplication.class, args);
    }
}
