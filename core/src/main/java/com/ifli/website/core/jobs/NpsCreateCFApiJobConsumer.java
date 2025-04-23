package com.ifli.website.core.jobs;

import com.day.cq.replication.Replicator;
import com.ifli.website.core.services.NpsCreateCFService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.event.jobs.Job;
import org.apache.sling.event.jobs.consumer.JobConsumer;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;


@Component(service = JobConsumer.class, immediate = true, property = {
        JobConsumer.PROPERTY_TOPICS + "=" + NpsCreateCFApiJobConsumer.JOB_TOPIC })
public class NpsCreateCFApiJobConsumer implements JobConsumer {

    @Reference
    private NpsCreateCFService npsCreateCFService;

    @Reference
    public
    ResourceHelper resourceHelper;


    Logger logger = LoggerFactory.getLogger(this.getClass());
    public static final String JOB_TOPIC = "com/ifli/website/core/jobs/npscreatecontentfragment";

    @Override
    public JobResult process(Job job) {

        logger.info("Mannually trigger job using servlet...");


        String rootPath = (String) job.getProperty("rootPath");
        String modelContentFragmentPath = (String) job.getProperty("modelContentFragmentPath");

        //@SuppressWarnings("unchecked")
        List<String[]> rows = (List<String[]>) job.getProperty("rows");

        npsCreateCFService.storeCSVDataContentFragment(rootPath, modelContentFragmentPath, rows);


        return JobConsumer.JobResult.OK;
    }


}
