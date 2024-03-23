package com.ifli.website.core.models;

import com.adobe.aem.wcm.seo.SeoTags;
import com.adobe.aem.wcm.seo.sitemap.PageTreeSitemapGenerator;
import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.ifli.website.core.services.CommonConfigService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.engine.SlingSettingsService;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.Source;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ScriptVariable;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.Session;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import java.util.*;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class HrefLangModel{


	@OSGiService
	private PageTreeSitemapGenerator pageTreeSitemapGenerator;

	@ScriptVariable
	private Page currentPage;

	@OSGiService
	ResourceHelper resourceHelper;
	@PostConstruct
	public void init() {
		getAlternateLanguageLinks();
	}

	public Map<Locale, String> getAlternateLanguageLinks() {
		 Map<Locale, String> alternateLanguageLinks;
			try {
				ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
				Resource resource = resourceResolver.getResource(this.currentPage.getPath());
				//String currentPath = this.currentPage.getPath();


					SeoTags seoTags = resource.adaptTo(SeoTags.class);
					alternateLanguageLinks = seoTags != null && seoTags.getAlternateLanguages().size() > 0
							? Collections.unmodifiableMap(seoTags.getAlternateLanguages())
							: Collections.emptyMap();

			} catch (NoClassDefFoundError ex) {
				alternateLanguageLinks = Collections.emptyMap();
			} catch (LoginException e) {
				throw new RuntimeException(e);
			}

		return alternateLanguageLinks;
	}


}
