package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.AskExpertModelService;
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
        adapters = AskExpertModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = AskExpertModel.COMPONENT_PATH)
public class AskExpertModel implements AskExpertModelService{
    protected static final String COMPONENT_PATH= IFLIComponentConstants.ASKEXPERT_COMPONENT;

    @ValueMapValue
    private String description;

    @ValueMapValue
    private String askexpertimg;

    @ValueMapValue
    private String askexperttitle;

    @ValueMapValue
    private String askexpertdescription;

    @ValueMapValue
    private String genderlabel;

    @ValueMapValue
    private String namelabel;

    @ValueMapValue
    private String nameplaceholder;

    @ValueMapValue
    private String phonelabel;

    @ValueMapValue
    private String phoneplaceholder;

    @ValueMapValue
    private String blueaskbtn;

    @ValueMapValue
    private String whiteaskbtn;

    @ChildResource(name = "askgendermultisection",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> genderList;

    Map<String,Object> genderOptions= new HashMap<>();

    @PostConstruct
    public void init(){
        populateGenderList();
    }

    public AskExpertModel populateGenderList(){
        if (Objects.nonNull(genderList)){
            genderOptions.put("genderOptionsList",getGenderMap(genderList));
        }
        return this;
    }

    private List<Object> getGenderMap(List<Resource> resources){
        List<Object> genderOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(genderListMap ->{
                Map<String, Object> genderMap= new HashMap<>();
                if (Objects.nonNull(genderListMap)){
                    genderListMap.getValueMap().forEach(genderMap::put);
                }
                genderOptionsList.add(genderMap);
            });
        }
        return genderOptionsList;
    }

    public String getDescription() {
        return description;
    }

    public String getAskexpertimg() {
        return askexpertimg;
    }

    public String getAskexperttitle() {
        return askexperttitle;
    }

    public String getAskexpertdescription() {
        return askexpertdescription;
    }

    public String getGenderlabel() {
        return genderlabel;
    }

    public String getNamelabel() {
        return namelabel;
    }

    public String getNameplaceholder() {
        return nameplaceholder;
    }

    public String getPhonelabel() {
        return phonelabel;
    }

    public String getPhoneplaceholder() {
        return phoneplaceholder;
    }

    public String getBlueaskbtn() {
        return blueaskbtn;
    }

    public String getWhiteaskbtn() {
        return whiteaskbtn;
    }

    public Map<String, Object> getGenderOptions() {
        return genderOptions;
    }
}
