package com.ifli.website.core.models.services;

import org.apache.sling.api.resource.Resource;

import java.util.List;
import java.util.Map;

public interface GetCallBackModelService {
    String getHiddeninput();
    Map<String, Object> getButtonOptions();
    String getEmaillabel();
    String getEmailvalue();
    String getMobilelabel();
    String getMobilevalue();
    String getPolicylabel();
    String getPolicyvalue();
    String getDateofbirthlabel();
    String getFetchdetailsbtn();
    String getReasonforcallbacklabeltext();
    Map<String, Object> getInputFields();
    String getFeedbackcategorylabel();
    String getFeedbackcategorycomment();
    String getFeedbackcheckboxtxt();
    String getGetbackbtn();
    String getBookslotbtn();

    String getCalenderdatakey();
    String getFetchbtnkey();
    String getReasondatakey();
    String getPolicynodatakey();
    String getBtndatakey();
    String getBooktimedatakey();
}
