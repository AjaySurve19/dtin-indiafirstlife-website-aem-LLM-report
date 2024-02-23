package com.ifli.website.core.models;

import com.day.cq.commons.jcr.JcrConstants;
import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.KnowledgeCenterModelService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.jcr.*;
import java.util.*;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = KnowledgeCenterModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = KnowledgeCenterModel.COMPONENT_PATH)
public class KnowledgeCenterModel implements KnowledgeCenterModelService {
    protected static final String COMPONENT_PATH= IFLIComponentConstants.KNOWLEDGECENTER_COMPONENT;

    @OSGiService
    private ResourceHelper resourceHelper;
    @Self
    private SlingHttpServletRequest request;
    private Logger logger = LoggerFactory.getLogger(this.getClass());
    @ValueMapValue
    private String text;

    @ChildResource(name = "blogtypeMultifield",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> KCOptionList;
    @ChildResource(name = "specificpath",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> specificpathList;

    Map<String,Object> KCOptions= new HashMap<>();
    List<String> catTagsList=new ArrayList<>();
    @PostConstruct
    public void init(){
        populateKCOptionList();
    }

    public KnowledgeCenterModel populateKCOptionList(){
        if (Objects.nonNull(KCOptionList)){
            KCOptions.put("KCOptionsList",getKCOptionMap(KCOptionList));
            KCOptions.put("tags",(KCOptionList));
        }
        return this;
    }

    private List<Object> getKCOptionMap(List<Resource> resources){
        List<Object> KCOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(KCOptionListMap ->{
                Map<String, Object> KCOptionMap= new HashMap<>();
                if (Objects.nonNull(KCOptionListMap)){
                    KCOptionListMap.getValueMap().forEach(KCOptionMap::put);
                }
                KCOptionsList.add(KCOptionMap);
            });
        }
        return KCOptionsList;
    }

    private List<String> tagsToFind(){
        List<String> tagList= new ArrayList<>();
        try {
            ResourceResolver resourceResolver=resourceHelper.getResourceResolver();
            String path=request.getPathInfo().replaceAll(".html","");
            Node node=resourceResolver.getResource(path).adaptTo(Node.class);
            if (node.hasNode(JcrConstants.JCR_CONTENT)){
                Node jcrNode=node.getNode(JcrConstants.JCR_CONTENT);
                if (jcrNode.hasProperty("cat_type")){
                    Property property=jcrNode.getProperty("cat_type");
                    Value[] values=property.getValues();
                    for (int i=0;i<values.length;i++){
                        tagList.add(values[i].getString());
                    }
                    return tagList;
                }
            }
        } catch (LoginException | RepositoryException e) {
            logger.error("Exception in Model {}",e.getMessage());
        }
        return tagList;
    }
    @Override
    public List<String> cqTags() {
        return tagsToFind();
    }

    @Override
    public String getText() {
        return text;
    }

    @Override
    public Map<String, Object> getKCOptions() {
        return KCOptions;
    }
}
