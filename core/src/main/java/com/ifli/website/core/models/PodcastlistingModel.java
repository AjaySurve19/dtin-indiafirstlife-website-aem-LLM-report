package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.PodcastlistingModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = PodcastlistingModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = PodcastlistingModel.COMPONENT_PATH)
public class PodcastlistingModel implements PodcastlistingModelService {
    protected static final String COMPONENT_PATH = IFLIComponentConstants.PODCASTLISTING_COMPONENT;

    @ValueMapValue
    private String title;

    @ValueMapValue
    private String blogCategory;

    @ValueMapValue
    private String totalcards;

    @ValueMapValue
    private String visible;

    @ValueMapValue
    private String count;

    @ValueMapValue
    private String loadmorecta;

    @Override
    public String getTitle() {
        return title;
    }

    @Override
    public String getBlogCategory() {
        return blogCategory;
    }

    @Override
    public String getTotalcards() {
        return totalcards;
    }

    @Override
    public String getVisible() {
        return visible;
    }

    @Override
    public String getCount() {
        return count;
    }

    @Override
    public String getLoadmorecta() {
        return loadmorecta;
    }
}
