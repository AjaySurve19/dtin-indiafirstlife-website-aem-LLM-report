package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.QuickPayModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = QuickPayModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = QuickPayModel.COMPONENT_PATH)
public class QuickPayModel implements QuickPayModelService {

    protected static final String COMPONENT_PATH= IFLIComponentConstants.QUICKPAY_COMPONENT;

    @ValueMapValue
    private String title;

    @ValueMapValue
    private String description;

    @Override
    public String getTitle() {
        return title;
    }

    @Override
    public String getDescription() {
        return description;
    }
}
