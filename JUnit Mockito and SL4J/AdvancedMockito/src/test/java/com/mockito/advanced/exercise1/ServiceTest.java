package com.mockito.advanced.exercise1;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

public class ServiceTest {

    @Test
    public void testServiceWithMockRepository() {

        // Step 1 : Create Mock Repository
        Repository mockRepository = mock(Repository.class);

        // Step 2 : Stub Repository Method
        when(mockRepository.getData()).thenReturn("Mock Data");

        // Step 3 : Create Service
        Service service = new Service(mockRepository);

        // Step 4 : Call Service Method
        String result = service.processData();

        // Step 5 : Verify Result
        assertEquals("Processed Mock Data", result);

        // Step 6 : Verify Repository Interaction
        verify(mockRepository).getData();

        System.out.println("Output : " + result);
        System.out.println("Advanced Exercise 1 Passed Successfully");
    }
}