package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.KnowledgeCenterModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ChildResource;
import org.apache.sling.models.annotations.injectorspecific.InjectionStrategy;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import javax.annotation.PostConstruct;
import java.util.*;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = KnowledgeCenterModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = KnowledgeCenterModel.COMPONENT_PATH)
public class KnowledgeCenterModel implements KnowledgeCenterModelService {
    protected static final String COMPONENT_PATH= IFLIComponentConstants.KNOWLEDGECENTER_COMPONENT;

    @ValueMapValue
    private String text;

    @ChildResource(name = "blogtypeMultifield",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> KCOptionList;

    Map<String,Object> KCOptions= new HashMap<>();

    @PostConstruct
    public void init(){
        populateKCOptionList();
    }

    public KnowledgeCenterModel populateKCOptionList(){
        if (Objects.nonNull(KCOptionList)){
            KCOptions.put("KCOptionsList",getKCOptionMap(KCOptionList));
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

    @Override
    public String getText() {
        return text;
    }

    @Override
    public Map<String, Object> getKCOptions() {
        return KCOptions;
    }
}
