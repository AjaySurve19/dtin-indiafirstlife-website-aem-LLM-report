package com.ifli.website.core.models;

import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.api.resource.Resource;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import java.util.Objects;

@SuppressWarnings({"squid:S2221","CQRules:AMSCORE-553","squid:CallToDeprecatedMethod"})
@Model(adaptables = {SlingHttpServletRequest.class, org.osgi.resource.Resource.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)

public class LanguageToggleModel {
    @OSGiService
    ResourceHelper resourceHelper;
    @Inject
    private Page currentPage;
    @Default(values = "")
    @Inject
    PageManager pageManager;

    @Inject
    String lanCode;

    @Default(values = "")
    @Inject
    String path;

    @Default(values = "")
    @Inject
    public String currentLang;

    @Default(values = "")
    @Inject
    public String replaceLang;

    public String getPath() {
        return path;
    }

    String currentPagePath = "";


    public String getCurrentPagePath() {
        return currentPagePath;
    }

    public void setCurrentPagePath(String currentPagePath) {
        this.currentPagePath = currentPagePath;
    }

    Resource resource;
    private Logger logger = LoggerFactory.getLogger(this.getClass());

    @PostConstruct
    public void init() {
        ResourceResolver resourceResolver = null;
        try {
            if (Objects.nonNull(currentPage)) {
                String currentPath = currentPage.getPath();
                resourceResolver = resourceHelper.getResourceResolver();
                String[] pathParts = currentPath.split("/");
                String newcurrentPath=currentPath;
                if (pathParts.length >= 4) {
                    pathParts[4] = currentLang;
                    newcurrentPath=  String.join("/", pathParts);

                }
                resource = resourceResolver.getResource(newcurrentPath);

                if (resource != null) {
                    setCurrentPagePath(newcurrentPath);
                } else {
                    setCurrentPagePath(currentPath);
                }
            }
        } catch (Exception e) {
            logger.error("error language switcher:{}", e.getMessage());
            setCurrentPagePath(currentPage.getPath());
        } finally {
            if (Objects.nonNull(resourceResolver)) {
                resourceResolver.close();
            }
        }
    }
}
