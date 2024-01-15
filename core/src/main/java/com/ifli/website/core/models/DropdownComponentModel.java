package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.DropdownComponentModelService;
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
        adapters = DropdownComponentModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = DropdownComponentModel.COMPONENT_PATH)
public class DropdownComponentModel implements  DropdownComponentModelService{
    
    protected static final String COMPONENT_PATH= IFLIComponentConstants.DROPDOWN_COMPONENT;

    @ValueMapValue
    private String label;

    @ValueMapValue
    private String selected;

    @ChildResource(name = "tabs",injectionStrategy = InjectionStrategy.OPTIONAL) @Default
    private List<Resource> optionList;

    Map<String,Object> dropdownOptions= new HashMap<>();

    @PostConstruct
    public void init(){
        populateOptionList();
    }

    public DropdownComponentModel populateOptionList(){
        if (Objects.nonNull(optionList)){
            dropdownOptions.put("dropdownOptionsList",getOptionMap(optionList));
        }
        return this;
    }

    private List<Object> getOptionMap(List<Resource> resources){
        List<Object> dropdownOptionsList= new ArrayList<>();
        if (Objects.nonNull(resources)){
            resources.forEach(optionListMap ->{
                Map<String, Object> optionMap= new HashMap<>();
                if (Objects.nonNull(optionListMap)){
                    optionListMap.getValueMap().forEach(optionMap::put);
                }
                dropdownOptionsList.add(optionMap);
            });
        }
        return dropdownOptionsList;
    }

    public String getLabel() {
        return label;
    }

    public String getSelected() {
        return selected;
    }

    public Map<String, Object> getDropdownOptions() {
        return dropdownOptions;
    }
}
