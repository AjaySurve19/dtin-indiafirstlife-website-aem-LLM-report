package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.ClaimBannerFormModelService;
import com.ifli.website.core.models.services.ClaimFormModelService;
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
        adapters = ClaimBannerFormModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = ClaimBannerFormModel.COMPONENT_PATH)
public class ClaimBannerFormModel implements ClaimBannerFormModelService {

    protected static final String COMPONENT_PATH = IFLIComponentConstants.CLAIMBANNERFORM_COMPONENT;

    @ValueMapValue
    private String lifeassured;

    @ValueMapValue
    private String masterpolicy;

    @ValueMapValue
    private String masterpolicyplaceholder;

    @ValueMapValue
    private String trackbasistitle;

    @ValueMapValue
    private String defaultext;

    @ValueMapValue
    private String trackbasisnumber;

    @ValueMapValue
    private String trackbasisnumberplaceholders;

    @ValueMapValue
    private String dob;

    @ValueMapValue
    private String ctatlink;

    @ValueMapValue
    private String ctatext;

    @ValueMapValue
    private String pretitle;

    @ValueMapValue
    private String desc;

    @ValueMapValue
    private String desclink;

    /* Multifield */
    @ChildResource(name = "tabs",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> lifeAssuredOptionList;

    Map<String,Object> lifeAssuredOptions= new HashMap<>();

    public ClaimBannerFormModel populateLifeAssuredOptionList(){
        if (Objects.nonNull(lifeAssuredOptionList)){
            lifeAssuredOptions.put("lifeAssuredOptionsList",getlifeAssuredOptionMap(lifeAssuredOptionList));
        }
        return this;
    }

    private List<Object> getlifeAssuredOptionMap(List<Resource> resources){
        List<Object> lifeAssuredOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(lifeAssuredOptionsListMap ->{
                Map<String, Object> lifeAssuredOptionMap= new HashMap<>();
                if (Objects.nonNull(lifeAssuredOptionsListMap)){
                    lifeAssuredOptionsListMap.getValueMap().forEach(lifeAssuredOptionMap::put);
                }
                lifeAssuredOptionsList.add(lifeAssuredOptionMap);
            });
        }
        return lifeAssuredOptionsList;
    }

    /* Multifield Track Basis*/
    @ChildResource(name = "track",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> trackBasisOptionList;

    Map<String,Object> trackBasisOptions= new HashMap<>();

    public ClaimBannerFormModel populateTrackBasisOptionList(){
        if (Objects.nonNull(trackBasisOptionList)){
            trackBasisOptions.put("trackBasisOptionsList",getTrackBasisOptionMap(trackBasisOptionList));
        }
        return this;
    }

    private List<Object> getTrackBasisOptionMap(List<Resource> resources){
        List<Object> trackBasisOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(trackBasisOptionListMap ->{
                Map<String, Object> trackBasisOptionMap= new HashMap<>();
                if (Objects.nonNull(trackBasisOptionListMap)){
                    trackBasisOptionListMap.getValueMap().forEach(trackBasisOptionMap::put);
                }
                trackBasisOptionsList.add(trackBasisOptionMap);
            });
        }
        return trackBasisOptionsList;
    }

    @PostConstruct
    public void init(){
        populateLifeAssuredOptionList();
        populateTrackBasisOptionList();
    }


    @Override
    public String getLifeassured() {
        return lifeassured;
    }

    @Override
    public String getMasterpolicy() {
        return masterpolicy;
    }

    @Override
    public String getMasterpolicyplaceholder() {
        return masterpolicyplaceholder;
    }

    @Override
    public String getTrackbasistitle() {
        return trackbasistitle;
    }

    @Override
    public String getDefaultext() {
        return this.defaultext;
    }

    @Override
    public String getTrackbasisnumber() {
        return trackbasisnumber;
    }

    @Override
    public String getTrackbasisnumberplaceholders() {
        return trackbasisnumberplaceholders;
    }

    @Override
    public String getDob() {
        return dob;
    }

    @Override
    public String getCtatlink() {
        return ctatlink;
    }

    @Override
    public String getCtatext() {
        return ctatext;
    }

    @Override
    public String getPretitle() {
        return pretitle;
    }

    @Override
    public String getDesc() {
        return desc;
    }

    @Override
    public String getDesclink() {
        return desclink;
    }

    @Override
    public Map<String, Object> getLifeAssuredOptions() {
        return lifeAssuredOptions;
    }

    @Override
    public Map<String, Object> getTrackBasisOptions() {
        return trackBasisOptions;
    }
}
