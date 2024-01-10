package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.LearnOverviewCardModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = LearnOverviewCardModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = LearnOverviewCardModel.COMPONENT_PATH)
public class LearnOverviewCardModel implements LearnOverviewCardModelService {
    protected static final String COMPONENT_PATH= IFLIComponentConstants.LEARNOVERVIEWCARD_COMPONENT;

    @ValueMapValue
    private String title;

    @ValueMapValue
    private String blogCategory;

    @ValueMapValue
    public String buttonText;

    @ValueMapValue
    public String buttonIcon;

    @Override
    public String getTitle() {
        return title;
    }

    @Override
    public String getBlogCategory() {
        return blogCategory;
    }

    @Override
    public String getButtonText() {
        return buttonText;
    }

    @Override
    public String getButtonIcon() {
        return buttonIcon;
    }
}
