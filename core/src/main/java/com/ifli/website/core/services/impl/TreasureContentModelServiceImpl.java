package com.ifli.website.core.services.impl;

import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.tagging.Tag;
import com.day.cq.tagging.TagManager;
import com.ifli.website.core.models.services.TreasureContentModelService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.*;

@Component(service = TreasureContentModelService.class,immediate = true)
public class TreasureContentModelServiceImpl implements TreasureContentModelService {
    private final Logger logger = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;
    @Override
    public Map<String, List<Object>> treasureContentList(String path, boolean isCategory,boolean byNameAsc,boolean byNameDesc,String count) {
        Map<String, List<Object>> finalMap=new LinkedHashMap<>();
        ResourceResolver resourceResolver=null;
        Session session=null;
        try {
            if (Objects.nonNull(path) && !path.equals("")){
                List<Object> blogList=new ArrayList<>();
                resourceResolver=resourceHelper.getResourceResolver();
                session=resourceResolver.adaptTo(Session.class);
                QueryManager queryManager = session.getWorkspace().getQueryManager();
                StringBuilder stringBuilder=new StringBuilder();
                stringBuilder.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE(["+path+"]) and s.[cq:template] = '/conf/ifliwebsite/settings/wcm/templates/treasure-content-detail-page' ");
                if (byNameAsc){
                    stringBuilder.append("order by s.[treasuretitle] asc");
                }else if (byNameDesc){
                    stringBuilder.append("order by s.[treasuretitle] desc");
                }else {
                    stringBuilder.append("order by s.[treasuredate] desc");
                }
                logger.error("Query to be executed {}",stringBuilder);
                Query query = queryManager.createQuery(stringBuilder.toString(), Query.JCR_SQL2);
                QueryResult queryResult = query.execute();
                NodeIterator nodeIterator = queryResult.getNodes();
                int queryLimit = 1;int catquerylimit = 1;
                if (isCategory){
                    while (nodeIterator.hasNext()){
                        Map<String,Object> propertyMap=new HashMap<>();
                        Node node= nodeIterator.nextNode();
                        PropertyIterator propertyIterator= node.getProperties();
                        while (propertyIterator.hasNext()){
                            Property property=propertyIterator.nextProperty();
                            if (!property.getName().contains("cq:") && !property.getName().contains("jcr:")){
                                if (!property.isMultiple()){
                                    if(property.getName().contains("date")){
                                        propertyMap.put(property.getName(),dateConversion(property.getValue().getString()));
                                    }else {
                                        propertyMap.put(property.getName(),property.getValue().getString());
                                    }
                                } else {
                                    Value[] values=property.getValues();
                                    List<String> tagList=new ArrayList<>();
                                    TagManager tagManager=resourceResolver.adaptTo(TagManager.class);
                                    for (int i=0;i<values.length;i++){
                                        Tag tag=tagManager.resolve(values[i].getString());
                                        tagList.add(tag.getTitle());
                                    }
                                    propertyMap.put(property.getName(),tagList);
                                }
                            }
                        }
                            String jcrTitle=node.hasProperty(JcrConstants.JCR_TITLE) ? node.getProperty(JcrConstants.JCR_TITLE).getString() : "";
                            propertyMap.put("title",jcrTitle);
                            propertyMap.put("pagepath",node.getParent().getPath());
                            StringBuffer viewcount=new StringBuffer();
                            viewcount.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([/content/ifliwebsite/in/counts])");
                            viewcount.append("AND s.[pagePath]='"+node.getPath().replace("/jcr:content","")+"'");
                            Query viewquery = queryManager.createQuery(viewcount.toString(), Query.JCR_SQL2);
                            QueryResult viewqueryResult = viewquery.execute();
                            NodeIterator viewnodeIterator = viewqueryResult.getNodes();
                            while (viewnodeIterator.hasNext()) {
                                Node viewnode = viewnodeIterator.nextNode();
                                if(viewnode.hasProperty("viewcount")){
                                    propertyMap.put("viewcount",viewnode.getProperty("viewcount").getString());
                                }
                            }
                        if (Objects.equals(count, "")) {
                            blogList.add(propertyMap);
                        }else if (queryLimit <= Integer.parseInt(count) && blogList.size()<Integer.parseInt(count)) {
                            blogList.add(propertyMap);
                            queryLimit++;
                        }
                    }
                    finalMap.put("blogList",blogList);
                }else {
                    while (nodeIterator.hasNext()){
                        List<Object> objectList=new ArrayList<>();
                        Map<String,Object> propertyMap=new HashMap<>();
                        Node node=nodeIterator.nextNode();
                        PropertyIterator propertyIterator= node.getProperties();
                        while (propertyIterator.hasNext()){
                            Property property=propertyIterator.nextProperty();
                            if (!property.getName().contains("cq:") && !property.getName().contains("jcr:")){
                                if (!property.isMultiple()){
                                    if(property.getName().contains("date")){
                                        propertyMap.put(property.getName(),dateConversion(property.getValue().getString()));
                                    }else {
                                    propertyMap.put(property.getName(),property.getValue().getString());
                                    }
                                } else {

                                    Value[] values=property.getValues();
                                    List<String> tagList=new ArrayList<>();
                                    TagManager tagManager=resourceResolver.adaptTo(TagManager.class);
                                    for (int i=0;i<values.length;i++){
                                        Tag tag=tagManager.resolve(values[i].getString());
                                        tagList.add(tag.getTitle());
                                    }
                                    propertyMap.put(property.getName(),tagList);
                                }
                            }
                        }
                        Node categoryNode=node.getParent().getParent();
                        String categoryName="";
                        if (categoryNode.hasNode(JcrConstants.JCR_CONTENT)){
                            Node jcrNode=categoryNode.getNode(JcrConstants.JCR_CONTENT);
                            categoryName=jcrNode.hasProperty(JcrConstants.JCR_TITLE) ? jcrNode.getProperty(JcrConstants.JCR_TITLE).getString() : "";
                        }
                        String jcrTitle=node.hasProperty(JcrConstants.JCR_TITLE) ? node.getProperty(JcrConstants.JCR_TITLE).getString() : "";
                        propertyMap.put("title",jcrTitle);
                        propertyMap.put("pagepath",node.getParent().getPath());
                        StringBuffer viewcount=new StringBuffer();
                        viewcount.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([/content/ifliwebsite/in/counts])");
                        viewcount.append("AND s.[pagePath]='"+node.getPath().replace("/jcr:content","")+"'");
                        Query viewquery = queryManager.createQuery(viewcount.toString(), Query.JCR_SQL2);
                        QueryResult viewqueryResult = viewquery.execute();
                        NodeIterator viewnodeIterator = viewqueryResult.getNodes();
                        while (viewnodeIterator.hasNext()) {
                            Node viewnode = viewnodeIterator.nextNode();
                            if(viewnode.hasProperty("viewcount")){
                                propertyMap.put("viewcount",viewnode.getProperty("viewcount").getString());
                            }
                        }

                        if (Objects.equals(count, "")) {
                            objectList.add(propertyMap);
                        } else if (queryLimit <= Integer.parseInt(count) && objectList.size()<Integer.parseInt(count)) {
                            objectList.add(propertyMap);
                            queryLimit++;
                        }
                        if (finalMap.containsKey(categoryName)){
                            List<Object> mainList=finalMap.get(categoryName);
                            if(Objects.equals(count, "")){
                                mainList.add(propertyMap);}
                            else if (catquerylimit <= Integer.parseInt(count) && mainList.size()<Integer.parseInt(count)) {
                                mainList.add(propertyMap);
                                catquerylimit++;
                            }
                        }else {
                            finalMap.put(categoryName,objectList);
                        }
                    }
                }
                return finalMap;
            }
        } catch (LoginException | RepositoryException e) {
            logger.error("Exception in the treasureContentList {}",e.toString());
        }
        return finalMap;
    }
    public String dateConversion(String date){
        // Input date string
        String inputDateStr = date;

        // Create a SimpleDateFormat object for parsing the input date
        SimpleDateFormat outputDateFormat = new SimpleDateFormat("dd MMM yyyy");
        outputDateFormat.setTimeZone(TimeZone.getTimeZone("UTC"));

        // Create a SimpleDateFormat object for formatting the output date
        SimpleDateFormat inputDateFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSXXX");
        inputDateFormat.setTimeZone(TimeZone.getTimeZone("Asia/Kolkata")); // Set the desired timezone (IST)

        try {
            // Parse the input date string
            Date inputDate = inputDateFormat.parse(inputDateStr);

            // Format the parsed date into the desired output format
            String outputDateStr = outputDateFormat.format(inputDate);

            return outputDateStr;
        } catch (ParseException e) {
            SimpleDateFormat inputDateFormatUTC = new SimpleDateFormat("d-MMM-yy");
            inputDateFormatUTC.setTimeZone(TimeZone.getTimeZone("UTC"));

            try {
                Date inputDateUTC=inputDateFormatUTC.parse(inputDateStr);
                String outputDateStr = outputDateFormat.format(inputDateUTC);
                return outputDateStr;
            } catch (ParseException ex) {
                logger.error("Exception in BlogModelImpl {}",e.getMessage());
            }
        }
        return "";
    }
}
