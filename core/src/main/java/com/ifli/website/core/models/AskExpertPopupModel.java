package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.AskExpertModelService;
import com.ifli.website.core.models.services.AskExpertPopupModelService;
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
        adapters = AskExpertPopupModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = AskExpertPopupModel.COMPONENT_PATH)
public class AskExpertPopupModel implements AskExpertPopupModelService {
    protected static final String COMPONENT_PATH= IFLIComponentConstants.ASKEXPERTPOPUP_COMPONENT;

    @ValueMapValue
    private String askexpertpopupimg;

    @ValueMapValue
    private String askexperpopupttitle;

    @ValueMapValue
    private String askexpertpopupcrossimage;

    @ValueMapValue
    private String askexperpopupdescription;

    @ValueMapValue
    private String askexperpopupcalendarlabel;

    @ValueMapValue
    private String booknowslot;

    @ChildResource(name = "askpopupslot",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> askPopupsLotList;

    Map<String,Object> askPopupsLotOptions= new HashMap<>();

    @PostConstruct
    public void init(){
        populateAskPopupsLotList();
    }

    public AskExpertPopupModel populateAskPopupsLotList(){
        if (Objects.nonNull(askPopupsLotList)){
            askPopupsLotOptions.put("askPopupsLotOptionsList",getAskPopupsLotMap(askPopupsLotList));
        }
        return this;
    }

    private List<Object> getAskPopupsLotMap(List<Resource> resources){
        List<Object> askPopupsLotOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(askPopupsLotListMap ->{
                Map<String, Object> askPopupsLotMap= new HashMap<>();
                if (Objects.nonNull(askPopupsLotListMap)){
                    askPopupsLotListMap.getValueMap().forEach(askPopupsLotMap::put);
                }
                askPopupsLotOptionsList.add(askPopupsLotMap);
            });
        }
        return askPopupsLotOptionsList;
    }

    @Override
    public String getAskexpertpopupimg() {
        return askexpertpopupimg;
    }

    @Override
    public String getAskexperpopupttitle() {
        return askexperpopupttitle;
    }

    @Override
    public String getAskexpertpopupcrossimage() {
        return askexpertpopupcrossimage;
    }

    @Override
    public String getAskexperpopupdescription() {
        return askexperpopupdescription;
    }

    @Override
    public String getAskexperpopupcalendarlabel() {
        return askexperpopupcalendarlabel;
    }

    @Override
    public String getBooknowslot() {
        return booknowslot;
    }

    @Override
    public Map<String, Object> getAskPopupsLotOptions() {
        return askPopupsLotOptions;
    }
}
