package com.ifli.website.core.models.services;

import java.util.Map;

public interface GetBackTabModelService {

    String getFormtitle();
    String getReasonforcallbacklabeltext();
    String getFullnamelabel();
    String getFullnamevalue();
    String getDatavalidatefullname();
    String getMobilenolabel();
    String getMobilenovalue();
    String getMobilevaluemaxlen();
    String getDatavalidatemobile();
    String getEmaillabel();
    String getEmailvalue();
    String getDatavalidateemail();
    String getGenderlabel();
    String getReasonforcallbacklabel();
    String getFeedbackcategorylabel();
    String getFeedbackcategorycomment();
    String getFeedbackcheckboxtxt();
    Map<String, Object> getGenderOptions();
    Map<String, Object> getReasonForCallOptions();
}
