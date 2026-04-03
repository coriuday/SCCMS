package com.sccms.complaint;

import org.springframework.stereotype.Component;

import java.time.Year;
import java.util.concurrent.atomic.AtomicInteger;

@Component
public class TicketNumberGenerator {

    private final AtomicInteger counter = new AtomicInteger(1);

    public String generate() {
        int seq = counter.getAndIncrement();
        return String.format("SCCMS-%d-%04d", Year.now().getValue(), seq);
    }
}
