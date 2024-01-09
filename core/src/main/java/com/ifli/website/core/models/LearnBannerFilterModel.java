package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.LearnBannerFilterModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ChildResource;
import org.apache.sling.models.annotations.injectorspecific.InjectionStrategy;

import javax.annotation.PostConstruct;
import java.util.*;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = LearnBannerFilterModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = LearnBannerFilterModel.COMPONENT_PATH)
public class LearnBannerFilterModel implements LearnBannerFilterModelService {
    protected static final String COMPONENT_PATH= IFLIComponentConstants.LEARNBANNERFILTER_COMPONENT;

    @ChildResource(name = "tabs",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> tabList;

    Map<String,Object> learnTabs= new HashMap<>();

    @PostConstruct
    public void init(){
        populateTabList();
    }

    public LearnBannerFilterModel populateTabList(){
        if (Objects.nonNull(tabList)){
            learnTabs.put("learnTabList",getTabMap(tabList));
        }
        return this;
    }

    private List<Object> getTabMap(List<Resource> resources){
        List<Object> learnTabList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(tabListMap ->{
                Map<String, Object> tabMap= new HashMap<>();
                if (Objects.nonNull(tabListMap)){
                    tabListMap.getValueMap().forEach(tabMap::put);
                }
                learnTabList.add(tabMap);
            });
        }
        return learnTabList;
    }

    @Override
    public Map<String, Object> getLearnTabs() {
        return learnTabs;
    }
}
