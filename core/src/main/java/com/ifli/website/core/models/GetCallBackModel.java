package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.GetCallBackModelService;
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
        adapters = GetCallBackModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = GetCallBackModel.COMPONENT_PATH)
public class GetCallBackModel implements GetCallBackModelService {

    protected static final String COMPONENT_PATH= IFLIComponentConstants.GETCALLBACK_COMPONENT;

    @ValueMapValue
    private String hiddeninput;

    /* Multifield Buttons Start */
    @ChildResource(name = "tabsmultifiled",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> buttonList;

    Map<String,Object> buttonOptions= new HashMap<>();

    public GetCallBackModel populateButtonList(){
        if (Objects.nonNull(buttonList)){
            buttonOptions.put("buttonOptionsList",getButtonOptionMap(buttonList));
        }
        return this;
    }

    private List<Object> getButtonOptionMap(List<Resource> resources){
        List<Object> buttonOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(optionListMap ->{
                Map<String, Object> buttonMap= new HashMap<>();
                if (Objects.nonNull(optionListMap)){
                    optionListMap.getValueMap().forEach(buttonMap::put);
                }
                buttonOptionsList.add(buttonMap);
            });
        }
        return buttonOptionsList;
    }
    /* Multifield Buttons End */

    @ValueMapValue
    private String emaillabel;

    @ValueMapValue
    private String emailvalue;

    @ValueMapValue
    private String mobilelabel;

    @ValueMapValue
    private String mobilevalue;

    @ValueMapValue
    private String policylabel;

    @ValueMapValue
    private String policyvalue;

    @ValueMapValue
    private String dateofbirthlabel;

    @ValueMapValue
    private String fetchdetailsbtn;

    @ValueMapValue
    private String reasonforcallbacklabeltext;

    @ValueMapValue
    private String calenderdatakey;

    @ValueMapValue
    private String fetchbtnkey;

    @ValueMapValue
    private String reasondatakey;

    @ValueMapValue
    private String policynodatakey;

    @ValueMapValue
    private String btndatakey;

    @ValueMapValue
    private String booktimedatakey;

    /* Multifield Input Field Start */
    @ChildResource(name = "concernmulti",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> inputFieldList;

    Map<String,Object> inputFields= new HashMap<>();

    public GetCallBackModel populateinputFieldList(){
        if (Objects.nonNull(inputFieldList)){
            inputFields.put("inputFieldList",getinputFieldMap(inputFieldList));
        }
        return this;
    }

    private List<Object> getinputFieldMap(List<Resource> resources){
        List<Object> inputFieldList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(inputFieldListMap ->{
                Map<String, Object> inputFieldMap= new HashMap<>();
                if (Objects.nonNull(inputFieldListMap)){
                    inputFieldListMap.getValueMap().forEach(inputFieldMap::put);
                }
                inputFieldList.add(inputFieldMap);
            });
        }
        return inputFieldList;
    }

    /* Multifield Input Field End */

    @PostConstruct
    public void init(){
        populateButtonList();
        populateinputFieldList();
    }

    @ValueMapValue
    private String feedbackcategorylabel;

    @ValueMapValue
    private String feedbackcategorycomment;

    @ValueMapValue
    private String feedbackcheckboxtxt;

    @ValueMapValue
    private String getbackbtn;

    @ValueMapValue
    private String bookslotbtn;

    @Override
    public String getHiddeninput() {
        return hiddeninput;
    }

    @Override
    public Map<String, Object> getButtonOptions() {
        return buttonOptions;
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
    public String getMobilelabel() {
        return mobilelabel;
    }

    @Override
    public String getMobilevalue() {
        return mobilevalue;
    }

    @Override
    public String getPolicylabel() {
        return policylabel;
    }

    @Override
    public String getPolicyvalue() {
        return policyvalue;
    }

    @Override
    public String getDateofbirthlabel() {
        return dateofbirthlabel;
    }

    @Override
    public String getFetchdetailsbtn() {
        return fetchdetailsbtn;
    }

    @Override
    public String getReasonforcallbacklabeltext() {
        return reasonforcallbacklabeltext;
    }

    @Override
    public Map<String, Object> getInputFields() {
        return inputFields;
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
    public String getGetbackbtn() {
        return getbackbtn;
    }

    @Override
    public String getBookslotbtn() {
        return bookslotbtn;
    }

    public String getCalenderdatakey() {
        return calenderdatakey;
    }

    public String getFetchbtnkey() {
        return fetchbtnkey;
    }

    public String getReasondatakey() {
        return reasondatakey;
    }

    public String getPolicynodatakey() {
        return policynodatakey;
    }

    public String getBtndatakey() {
        return btndatakey;
    }

    public String getBooktimedatakey() {
        return booktimedatakey;
    }
}
