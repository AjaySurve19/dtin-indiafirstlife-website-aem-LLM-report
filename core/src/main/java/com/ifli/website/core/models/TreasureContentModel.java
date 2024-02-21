package com.ifli.website.core.models;

import com.ifli.website.core.models.services.TreasureContentModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Model(adaptables = SlingHttpServletRequest.class,defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class TreasureContentModel {
    @OSGiService
    TreasureContentModelService treasureContentModelService;
    @Inject
    @Default(values = "")
    String path;
    @Inject
    @Default(values = "")
    String isCategory;
    Map<String, List<Object>> mainMap=new HashMap<>();
    @PostConstruct
    protected void init(){
        boolean isCat=this.isCategory.equals("") ? false : Boolean.parseBoolean(this.isCategory);
        mainMap=treasureContentModelService.treasureContentList(path,isCat);
    }
    public Map<String, List<Object>> getBlogDetails() {
        return mainMap;
    }
}
