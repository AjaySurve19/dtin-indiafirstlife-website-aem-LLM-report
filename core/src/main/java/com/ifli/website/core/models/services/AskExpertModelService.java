package com.ifli.website.core.models.services;

import java.util.Map;

public interface AskExpertModelService {
    String getDescription();
    String getAskexpertimg();
    String getAskexperttitle();
    String getAskexpertdescription();
    String getGenderlabel();
    String getNamelabel();
    String getNameplaceholder();
    String getPhonelabel();
    String getPhoneplaceholder();
    String getBlueaskbtn();
    String getWhiteaskbtn();
    Map<String, Object> getGenderOptions();
}
