package com.ifli.website.core.services;

public interface NavConfigurationService {
	String getNavauthUrl();
	String getNavauthHeader();
	String getNavGrant_type();
	String getNavDetailsApiUrl();

	String getNavReturnsauthUrl();
	String getNavReturnsauthHeader();
	String getNavReturnsGrant_type();
	String getNavReturnsApiUrl();
}
