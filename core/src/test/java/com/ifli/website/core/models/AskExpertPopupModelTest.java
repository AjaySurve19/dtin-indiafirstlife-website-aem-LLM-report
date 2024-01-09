package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import java.util.ArrayList;
import java.util.Map;

@ExtendWith(AemContextExtension.class)
public class AskExpertPopupModelTest {
    private final AemContext aemContext=new AemContext();

    AskExpertPopupModel askExpertPopupModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(AskExpertPopupModel.class);
        aemContext.load().json("/com/ifli/website/core/models/AskExpertPopupModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/askexpertpopupdata");
        askExpertPopupModel=resource.adaptTo(AskExpertPopupModel.class);
    }

    @Test
    void getAskexpertpopupimgTest() {
        String actual = askExpertPopupModel.getAskexpertpopupimg();
        Assert.assertEquals("askexpertpopupimg", actual);
    }

    @Test
    void getAskexperpopupttitleTest() {
        String actual = askExpertPopupModel.getAskexperpopupttitle();
        Assert.assertEquals("Ask an Expert", actual);
    }

    @Test
    void getAskexpertpopupcrossimageTest() {
        String actual = askExpertPopupModel.getAskexpertpopupcrossimage();
        Assert.assertEquals("askexpertpopupcrossimage", actual);
    }

    @Test
    void getAskexperpopupdescriptionTest() {
        String actual = askExpertPopupModel.getAskexperpopupdescription();
        Assert.assertEquals("Let Us know a suitable time for you.", actual);
    }

    @Test
    void getAskexperpopupcalendarlabelTest() {
        String actual = askExpertPopupModel.getAskexperpopupcalendarlabel();
        Assert.assertEquals("Pick a Date", actual);
    }

    @Test
    void getBooknowslotTest() {
        String actual = askExpertPopupModel.getBooknowslot();
        Assert.assertEquals("Book a call", actual);
    }

    @Test
    void getDropdownOptionsTest() {
        Map<String, Object> newMap = askExpertPopupModel.getAskPopupsLotOptions();
        junit.framework.Assert.assertTrue(newMap.containsKey("askPopupsLotOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("askPopupsLotOptionsList");
        String[] selectslot = new String[]{"9:00 AM - 11:00 AM", "11:00 AM - 1:00 PM"};
        String[] slotcheck = new String[]{"on", "off"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(selectslot[i], (String) objectMap.get("selectslot"));
            Assert.assertEquals(slotcheck[i], (String) objectMap.get("slotcheck"));
        }
    }

}
