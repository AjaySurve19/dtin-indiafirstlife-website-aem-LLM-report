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
import java.util.*;

@Component(service = TreasureContentModelService.class,immediate = true)
public class TreasureContentModelServiceImpl implements TreasureContentModelService {
    private final Logger LOGGER = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;
    @Override
    public Map<String, List<Object>> treasureContentList(String path, boolean isCategory,boolean byNameAsc,boolean byNameDesc) {
        Map<String, List<Object>> finalMap=new LinkedHashMap<>();
        ResourceResolver resourceResolver=null;
        Session session=null;
        try {
            if (Objects.nonNull(path) && path!=""){
                List<Object> blogList=new ArrayList<>();
                resourceResolver=resourceHelper.getResourceResolver();
                session=resourceResolver.adaptTo(Session.class);
                QueryManager queryManager = session.getWorkspace().getQueryManager();
                StringBuffer stringBuffer=new StringBuffer();
                stringBuffer.append("SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE(["+path+"]) and s.[cq:template] = '/conf/ifliwebsite/settings/wcm/templates/treasure-content-detail-page' ");
                if (byNameAsc){
                    stringBuffer.append("order by s.[treasuretitle] asc");
                }else if (byNameDesc){
                    stringBuffer.append("order by s.[treasuretitle] desc");
                }else {
                    stringBuffer.append("order by s.[treasuredate] desc");
                }
                LOGGER.error("Query to be executed {}",stringBuffer);
                Query query = queryManager.createQuery(stringBuffer.toString(), Query.JCR_SQL2);
                QueryResult queryResult = query.execute();
                NodeIterator nodeIterator = queryResult.getNodes();
                if (isCategory){
                    while (nodeIterator.hasNext()){
                        Map<String,Object> propertyMap=new HashMap<>();
                        Node node= nodeIterator.nextNode();
                        PropertyIterator propertyIterator= node.getProperties();
                        while (propertyIterator.hasNext()){
                            Property property=propertyIterator.nextProperty();
                            if (!property.getName().contains("cq:") && !property.getName().contains("jcr:")){
                                if (!property.isMultiple()){
                                    propertyMap.put(property.getName(),property.getValue().getString());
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
                        blogList.add(propertyMap);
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
                                    propertyMap.put(property.getName(),property.getValue().getString());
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
                        objectList.add(propertyMap);
                        if (finalMap.containsKey(categoryName)){
                            List<Object> mainList=finalMap.get(categoryName);
                            mainList.add(propertyMap);
                        }else {
                            finalMap.put(categoryName,objectList);
                        }
                    }
                }
                return finalMap;
            }
        } catch (LoginException e) {
            LOGGER.error("Exception in the treasureContentList {}",e);
        } catch (RepositoryException e) {
            LOGGER.error("Exception in the treasureContentList {}",e);
        }
        return null;
    }
}
