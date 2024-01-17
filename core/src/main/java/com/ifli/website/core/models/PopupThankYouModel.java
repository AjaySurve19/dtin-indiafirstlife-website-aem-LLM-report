package com.ifli.website.core.models;

import com.ifli.website.core.constants.IFLIComponentConstants;
import com.ifli.website.core.models.services.PopupThankYouModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

@Model(adaptables = {SlingHttpServletRequest.class, Resource.class},
        adapters = PopupThankYouModelService.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL,
        resourceType = PopupThankYouModel.COMPONENT_PATH)
public class PopupThankYouModel implements PopupThankYouModelService {
    protected static final String COMPONENT_PATH= IFLIComponentConstants.POPUPTHANKYOU_COMPONENT;

    @ValueMapValue
    private String popupimg;

    @ValueMapValue
    private String popuptitle;

    @ValueMapValue
    private String popupdescrip;

    @ValueMapValue
    private String popupimgmob;

    @ValueMapValue
    private String popuptitleimg;

    @Override
    public String getPopupimg() {
        return popupimg;
    }

    @Override
    public String getPopuptitle() {
        return popuptitle;
    }

    @Override
    public String getPopupdescrip() {
        return popupdescrip;
    }

    public String getPopupimgmob() {
        return popupimgmob;
    }

    public String getPopuptitleimg() {
        return popuptitleimg;
    }
}
