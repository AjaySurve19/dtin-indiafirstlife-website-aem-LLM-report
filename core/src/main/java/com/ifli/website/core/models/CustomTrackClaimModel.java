package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.CustomTrackClaimModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = CustomTrackClaimModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = CustomTrackClaimModel.COMPONENT_PATH)
public class CustomTrackClaimModel implements CustomTrackClaimModelService {
    protected static final String COMPONENT_PATH= IFLIComponentConstants.CUSTOMCLAIMTRACK_COMPONENT;

    @ValueMapValue
    private String pretitle;

    @ValueMapValue
    private String desc;

    @ValueMapValue
    private String desclink;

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
}
