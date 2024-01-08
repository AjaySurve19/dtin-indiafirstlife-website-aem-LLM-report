package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.GetBackTabModelService;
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
        adapters = GetBackTabModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = GetBackTabModel.COMPONENT_PATH)
public class GetBackTabModel implements GetBackTabModelService {
    protected static final String COMPONENT_PATH = IFLIComponentConstants.GETBACKTAB_COMPONENT;

    @ValueMapValue
    private String formtitle;

    @ValueMapValue
    private String reasonforcallbacklabeltext;

    @ValueMapValue
    private String fullnamelabel;

    @ValueMapValue
    private String fullnamevalue;

    @ValueMapValue
    private String datavalidatefullname;

    @ValueMapValue
    private String mobilenolabel;

    @ValueMapValue
    private String mobilenovalue;

    @ValueMapValue
    private String mobilevaluemaxlen;

    @ValueMapValue
    private String datavalidatemobile;

    @ValueMapValue
    private String emaillabel;

    @ValueMapValue
    private String emailvalue;

    @ValueMapValue
    private String datavalidateemail;

    @ValueMapValue
    private String genderlabel;

    @ValueMapValue
    private String reasonforcallbacklabel;

    @ValueMapValue
    private String feedbackcategorylabel;

    @ValueMapValue
    private String feedbackcategorycomment;

    @ValueMapValue
    private String feedbackcheckboxtxt;

    /* Multifield */
    @ChildResource(name = "gendermulti",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> genderOptionList;

    Map<String,Object> genderOptions= new HashMap<>();

    public GetBackTabModel populateGenderOptionList(){
        if (Objects.nonNull(genderOptionList)){
            genderOptions.put("genderOptionsList",getGenderOptionMap(genderOptionList));
        }
        return this;
    }

    private List<Object> getGenderOptionMap(List<Resource> resources){
        List<Object> genderOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(genderOptionsListMap ->{
                Map<String, Object> genderOptionMap= new HashMap<>();
                if (Objects.nonNull(genderOptionsListMap)){
                    genderOptionsListMap.getValueMap().forEach(genderOptionMap::put);
                }
                genderOptionsList.add(genderOptionMap);
            });
        }
        return genderOptionsList;
    }

    /* Multifield Track Basis*/
    @ChildResource(name = "reasonforcallmulti",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> reasonForCallOptionList;

    Map<String,Object> reasonForCallOptions= new HashMap<>();

    public GetBackTabModel populateReasonForCallOptionList(){
        if (Objects.nonNull(reasonForCallOptionList)){
            reasonForCallOptions.put("reasonForCallOptionsList",getReasonForCallOptionMap(reasonForCallOptionList));
        }
        return this;
    }

    private List<Object> getReasonForCallOptionMap(List<Resource> resources){
        List<Object> reasonForCallOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(reasonForCallOptionListMap ->{
                Map<String, Object> reasonForCallOptionMap= new HashMap<>();
                if (Objects.nonNull(reasonForCallOptionListMap)){
                    reasonForCallOptionListMap.getValueMap().forEach(reasonForCallOptionMap::put);
                }
                reasonForCallOptionsList.add(reasonForCallOptionMap);
            });
        }
        return reasonForCallOptionsList;
    }

    @PostConstruct
    public void init(){
        populateGenderOptionList();
        populateReasonForCallOptionList();
    }

    @Override
    public String getFormtitle() {
        return formtitle;
    }

    @Override
    public String getReasonforcallbacklabeltext() {
        return reasonforcallbacklabeltext;
    }

    @Override
    public String getFullnamelabel() {
        return fullnamelabel;
    }

    @Override
    public String getFullnamevalue() {
        return fullnamevalue;
    }

    @Override
    public String getDatavalidatefullname() {
        return datavalidatefullname;
    }

    @Override
    public String getMobilenolabel() {
        return mobilenolabel;
    }

    @Override
    public String getMobilenovalue() {
        return mobilenovalue;
    }

    @Override
    public String getMobilevaluemaxlen() {
        return mobilevaluemaxlen;
    }

    @Override
    public String getDatavalidatemobile() {
        return datavalidatemobile;
    }

    @Override
    public String getEmaillabel() {
        return emaillabel;
    }

    @Override
    public String getEmailvalue() {
        return emailvalue;
    }

    @Override
    public String getDatavalidateemail() {
        return datavalidateemail;
    }

    @Override
    public String getGenderlabel() {
        return genderlabel;
    }

    @Override
    public String getReasonforcallbacklabel() {
        return reasonforcallbacklabel;
    }

    @Override
    public String getFeedbackcategorylabel() {
        return feedbackcategorylabel;
    }

    @Override
    public String getFeedbackcategorycomment() {
        return feedbackcategorycomment;
    }

    @Override
    public String getFeedbackcheckboxtxt() {
        return feedbackcheckboxtxt;
    }

    @Override
    public Map<String, Object> getGenderOptions() {
        return genderOptions;
    }

    @Override
    public Map<String, Object> getReasonForCallOptions() {
        return reasonForCallOptions;
    }

}
