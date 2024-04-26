package com.ifli.website.core.services.impl;

import java.util.Calendar;
import java.util.Locale;
import java.util.Optional;

import com.adobe.aem.wcm.seo.sitemap.PageTreeSitemapGenerator;
import com.drew.lang.annotations.NotNull;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.sitemap.SitemapException;
import org.apache.sling.sitemap.builder.Sitemap;
import org.apache.sling.sitemap.builder.Url;
import org.apache.sling.sitemap.spi.common.SitemapLinkExternalizer;
import org.apache.sling.sitemap.spi.generator.ResourceTreeSitemapGenerator;
import org.apache.sling.sitemap.spi.generator.SitemapGenerator;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.component.propertytypes.ServiceRanking;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.wcm.api.Page;

import javax.jcr.Node;
import javax.jcr.PathNotFoundException;
import javax.jcr.RepositoryException;
import javax.jcr.ValueFormatException;


@SuppressWarnings("squid:S2221")
@Component(service = SitemapGenerator.class)
@ServiceRanking(20)
public class IFLSitemapGenerator extends ResourceTreeSitemapGenerator {
	private final Logger logger = LoggerFactory.getLogger(this.getClass());
	@Reference
	private SitemapLinkExternalizer externalizer;

	@Reference
	private PageTreeSitemapGenerator defaultGenerator;


	@Override
	protected void addResource(final String name, final Sitemap sitemap, final Resource resource) throws
			SitemapException {
		try {
			final Page page = resource.adaptTo(Page.class);
			final String location = this.externalizer.externalize(resource);
			final Url url;
			url = sitemap.addUrl(location);
			final Calendar lastmod = Optional.ofNullable(page.getLastModified())
					.orElse(page.getContentResource()
							.getValueMap()
							.get(JcrConstants.JCR_CREATED, Calendar.class));
			Node node = resource.getChild(JcrConstants.JCR_CONTENT).adaptTo(Node.class);
			logger.debug("Page Path: "+url.toString());
			if (lastmod != null) {
				if (node.hasProperty("freq")) {
					String freq = node.getProperty("freq").getString();
					logger.debug("freq"+freq);
					url.setChangeFrequency(Url.ChangeFrequency.valueOf(freq.toUpperCase(Locale.ROOT)));
					logger.debug("freq set for page from propertries"+url.setChangeFrequency(Url.ChangeFrequency.valueOf(freq.toUpperCase(Locale.ROOT))).toString());
				} else {
						url.setChangeFrequency(Url.ChangeFrequency.WEEKLY);
				}

				if (node.hasProperty("priority")){
					Double prio = node.getProperty("priority").getDouble();
					logger.debug("priority"+prio);
					url.setPriority(prio);
				}else {
						url.setPriority(0.9);
				}
			}

		}  catch (ValueFormatException e) {
			logger.error("ValueFormatException {}", e);
		} catch (PathNotFoundException e) {
			logger.error("PathNotFoundException {}", e);
		} catch (RepositoryException e) {
			logger.error("RepositoryException {}", e);
		}catch(Exception e){
			logger.error("error in sitemap {}", e);
		}
	}

	@Override
	protected final boolean shouldInclude(@NotNull Resource resource) {
		return super.shouldInclude(resource)
				&& Optional.ofNullable(resource.adaptTo(Page.class)).map(this::shouldInclude).orElse(Boolean.FALSE);
	}

	@SuppressWarnings("squid:CallToDeprecatedMethod")
	private boolean shouldInclude(Page page) {
		return defaultGenerator.isPublished(page)
				&& !defaultGenerator.isNoIndex(page)
				&& !defaultGenerator.isRedirect(page)
				&& !defaultGenerator.isProtected(page);
	}


}
