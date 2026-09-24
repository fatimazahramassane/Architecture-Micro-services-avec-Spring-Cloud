package com.fatimazahramassane.customerservice;

import com.fatimazahramassane.customerservice.Repository.CustomerRepository;
import com.fatimazahramassane.customerservice.config.CustomerConfigParams;
import com.fatimazahramassane.customerservice.entities.Customer;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableConfigurationProperties(CustomerConfigParams.class)
public class CustomerServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CustomerServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner start(CustomerRepository customerRepository){
        return args -> {
            customerRepository.save(Customer.builder()
                    .name("Ali").email("ali@gmail.com").build());
            customerRepository.save(Customer.builder()
                    .name("Salma").email("salma@gmail.com").build());
            customerRepository.save(Customer.builder()
                    .name("Aicha").email("aicha@gmail.com").build());
        };
    }
}


