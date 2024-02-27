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
    @Inject
    @Default(values = "")
    String byNameAsc;
    @Inject
    @Default(values = "")
    String byNameDesc;

    @Inject
    @Default(values = "")
    String count;

    Map<String, List<Object>> mainMap=new HashMap<>();
    @PostConstruct
    protected void init(){
        boolean isCat=this.isCategory.equals("") ? false : Boolean.parseBoolean(this.isCategory);
        boolean byNameAscending=this.byNameAsc.equals("") ? false : Boolean.parseBoolean(this.byNameAsc);
        boolean byNameDescending=this.byNameDesc.equals("") ? false : Boolean.parseBoolean(this.byNameDesc);
        mainMap=treasureContentModelService.treasureContentList(path,isCat,byNameAscending,byNameDescending,count);
    }
    public Map<String, List<Object>> treasureContentList() {
        return mainMap;
    }
}
