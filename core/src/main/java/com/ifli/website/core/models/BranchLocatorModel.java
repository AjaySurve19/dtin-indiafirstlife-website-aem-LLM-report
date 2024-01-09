package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.BranchLocatorModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = BranchLocatorModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = BranchLocatorModel.COMPONENT_PATH)
public class BranchLocatorModel implements BranchLocatorModelService {

    protected static final String COMPONENT_PATH= IFLIComponentConstants.BRANCHLOCATOR_COMPONENT;

    @ValueMapValue
    private String title;

    @ValueMapValue
    private String selectlocation;

    @ValueMapValue
    private String lctmebtn;

    @ValueMapValue
    private String radius;

    @Override
    public String getTitle() {
        return title;
    }

    @Override
    public String getSelectlocation() {
        return selectlocation;
    }

    @Override
    public String getLctmebtn() {
        return lctmebtn;
    }

    @Override
    public String getRadius() {
        return radius;
    }
}
