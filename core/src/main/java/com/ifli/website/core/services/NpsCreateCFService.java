package com.ifli.website.core.services;

        import com.opencsv.CSVReader;
        import org.apache.sling.event.jobs.consumer.JobConsumer;

        import java.util.List;

public interface NpsCreateCFService {
    String callStoreCSVDataCFJob(CSVReader csvReader, String rootPath, String modelContentFragmentPath, String propertyName, Boolean requestVariations);

    JobConsumer.JobResult storeCSVDataContentFragment(String rootPath, String modelContentFragmentPath, List<String[]> rows);
}
