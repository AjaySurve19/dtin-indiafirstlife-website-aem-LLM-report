package com.ifli.website.core.caconfigs;

import org.apache.sling.caconfig.annotation.Configuration;
import org.apache.sling.caconfig.annotation.Property;

@Configuration(label="Contact Email", description="This email will be provided to users")
public @interface ContactConfiguration {

	@Property(label="Email ID", description="Customers will try to contact this email!")
	String email() default "support@indiafirstlife.com";

	@Property(label="Contact Number", description="Customers will try to contact this  for Buy Online!")
	String contactno() default "1800 9999 0909";

	@Property(label="Contact Number", description="Connect us on WhatsApp!")
	String whatsAppno() default "8828840199";

}
