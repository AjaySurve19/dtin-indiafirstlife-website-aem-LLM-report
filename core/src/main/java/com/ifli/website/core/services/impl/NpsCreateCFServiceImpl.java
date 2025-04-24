package com.ifli.website.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.ContentFragmentException;
import com.adobe.cq.dam.cfm.FragmentTemplate;
import com.day.cq.replication.ReplicationActionType;
import com.day.cq.replication.ReplicationException;
import com.day.cq.replication.ReplicationStatus;
import com.day.cq.replication.Replicator;
import com.ifli.website.core.jobs.NpsCreateCFApiJobConsumer;
import com.ifli.website.core.services.NpsCreateCFService;
import com.ifli.website.core.services.ResourceHelper;
import com.opencsv.CSVReader;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.event.jobs.Job;
import org.apache.sling.event.jobs.JobManager;
import org.apache.sling.event.jobs.consumer.JobConsumer;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;



@Component(service = NpsCreateCFService.class, immediate = true)
public class NpsCreateCFServiceImpl implements NpsCreateCFService {

    private final Logger logger = LoggerFactory.getLogger(this.getClass());

    @Reference
    public
    ResourceHelper resourceHelper;

    @Reference
    JobManager jobManager;

    @Reference
    private Replicator replicator;

    @Override
    public String callStoreCSVDataCFJob(CSVReader csvReader, String rootPath, String modelContentFragmentPath, String propertyName, Boolean requestVariations) {
        String jobState = "";

        try {
            List<String[]> rows = csvReader.readAll();
            if (rows.isEmpty()) {
                return "CSV file is empty";
            }

            Map<String, Object> jobProperties = new HashMap<>();
            jobProperties.put("rows", rows);
            jobProperties.put("rootPath", rootPath);
            jobProperties.put("modelContentFragmentPath", modelContentFragmentPath);
            jobProperties.put("propertyName", propertyName);
            jobProperties.put("requestVariations", requestVariations);

            Job job= jobManager.addJob(NpsCreateCFApiJobConsumer.JOB_TOPIC, jobProperties);

            jobState = job.getJobState().toString();
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        return jobState;

    }

    public JobConsumer.JobResult storeCSVDataContentFragment(String rootPath, String modelContentFragmentPath, List<String[]> commentsArray) {

        List<String> list = new ArrayList<>();
        Session session=null;
        ResourceResolver resourceResolver = null;

        try {
            resourceResolver = resourceHelper.getResourceResolver();
            Resource cfParentResource = resourceResolver.resolve(rootPath);
            Resource templateOrModelRsc = resourceResolver.getResource(modelContentFragmentPath);
            session = resourceResolver.adaptTo(Session.class);
            FragmentTemplate tpl = templateOrModelRsc.adaptTo(FragmentTemplate.class);
            ContentFragment newFragment = null;

            String[] key = commentsArray.get(0);

            commentsArray.remove(0);
            int j = 0;
            int count = 0;


            Resource resource = resourceResolver.getResource(rootPath);
            if(resource.getPath().equals("/content/dam/ifliwebsite/in/en/nps-comments-content-fragment")){
                if(resource.hasChildren()) {

                    QueryManager queryManager = session.getWorkspace().getQueryManager();
                    StringBuffer queryStringBuffer = new StringBuffer();
                    queryStringBuffer.append("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE([/content/dam/ifliwebsite/in/en/nps-comments-content-fragment])");
                    Query query = queryManager.createQuery(queryStringBuffer.toString(), Query.JCR_SQL2);

                    QueryResult queryResult = query.execute();
                    NodeIterator nodeIterator = queryResult.getNodes();

                    while (nodeIterator.hasNext()) {
                        Node node = nodeIterator.nextNode();
                        String path = node.getPath();
                        Resource pageResource = resourceResolver.getResource(path);
                        if (pageResource != null) {
                            ReplicationStatus replicationStatus = pageResource.adaptTo(ReplicationStatus.class);
                            if (replicationStatus != null && replicationStatus.isActivated()) {
                                // Deactivate the page
                                replicator.replicate(session, ReplicationActionType.DEACTIVATE,
                                        pageResource.getPath());
                                node.remove();
                                session.save();
                                logger.info("nps session save: {}", replicationStatus.isActivated());

                            }
                        }
                    }
                }

            }

            for (String[] values : commentsArray) {

                String cfNameText="npsCommentsCf";
                count++;

                String cfName = cfNameText + "-" + count;

                newFragment = tpl.createFragment(cfParentResource, cfName, toCamelCase(cfName));
                logger.info("newFragment nps: {}",newFragment);

                j++;

                list.add(setValueInContentFragment(values, key, newFragment).toString());
                logger.info("list nps: {}",list);
                logger.info("replicate before fragmentName: {}",newFragment.getName());

                String fragmentPath = "/content/dam/ifliwebsite/in/en/nps-comments-content-fragment/" + newFragment.getName();

                logger.info("replicate before nps: {}",fragmentPath);


                replicator.replicate(session, ReplicationActionType.ACTIVATE, fragmentPath);
                session.save();
                logger.info("replicate after nps: {}",fragmentPath);

            }


        } catch (ContentFragmentException | RepositoryException | LoginException e) {
            logger.error("Exception nps: {}",e.getMessage());

        } catch (ReplicationException e) {
            throw new RuntimeException(e);
        } finally {
            if (resourceResolver!=null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        //return list.toString();

        logger.info("Process9 API Job is end....");
        return JobConsumer.JobResult.OK;
    }

    public  String toCamelCase(String input) {
        StringBuilder result = new StringBuilder();
        boolean capitalizeNext = false;

        for (char c : input.toCharArray()) {
            if (c == ' ' || c == '_') {
                capitalizeNext = true;
            } else {
                if (capitalizeNext) {
                    result.append(Character.toUpperCase(c));
                    capitalizeNext = false;
                } else {
                    result.append(Character.toLowerCase(c));
                }
            }
        }

        return result.toString();
    }


    public Map<String, String> setValueInContentFragment(String[] values, String[] key, ContentFragment newFragment) throws ContentFragmentException {
        Map<String, String> map = new HashMap<>();
        if (newFragment != null) {
            for (int i = 0; i < values.length; i++) {
                String keyValue = key[i];
                String keyValueToCamelCase = toCamelCase(keyValue.trim());
                if(keyValueToCamelCase.contains("\uFEFF")){
                    keyValueToCamelCase = keyValueToCamelCase.replace("\uFEFF", "");
                }
                String valueData = values[i];
                if(newFragment.hasElement(keyValueToCamelCase)) {
                    ContentElement element = newFragment.getElement(keyValueToCamelCase);
                    element.setContent(valueData, "text/plain");
                }
                map.put(keyValueToCamelCase, valueData);
            }
        }
        return map;
    }


}


