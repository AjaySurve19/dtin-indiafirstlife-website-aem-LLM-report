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
public class GetBackTabModelTest {
    private final AemContext aemContext=new AemContext();

    GetBackTabModel getBackTabModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(GetBackTabModel.class);
        aemContext.load().json("/com/ifli/website/core/models/GetBackTabModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/getbacktabdata");
        getBackTabModel=resource.adaptTo(GetBackTabModel.class);
    }

    @Test
    void getFormtitleTest() {
        String actual = getBackTabModel.getFormtitle();
        Assert.assertEquals("formtitle", actual);
    }
    @Test
    void getReasonforcallbacklabeltextTest() {
        String actual = getBackTabModel.getReasonforcallbacklabeltext();
        Assert.assertEquals("reasonforcallbacklabeltext", actual);
    }
    @Test
    void getFullnamelabelTest() {
        String actual = getBackTabModel.getFullnamelabel();
        Assert.assertEquals("Full Name", actual);
    }
    @Test
    void getFullnamevalueTest() {
        String actual = getBackTabModel.getFullnamevalue();
        Assert.assertEquals("Add First Name", actual);
    }
    @Test
    void getDatavalidatefullnameTest() {
        String actual = getBackTabModel.getDatavalidatefullname();
        Assert.assertEquals("fullname", actual);
    }
    @Test
    void getMobilenolabelTest() {
        String actual = getBackTabModel.getMobilenolabel();
        Assert.assertEquals("Mobile Number", actual);
    }
    @Test
    void getMobilenovalueTest() {
        String actual = getBackTabModel.getMobilenovalue();
        Assert.assertEquals("Add Mobile Number", actual);
    }
    @Test
    void getMobilevaluemaxlenTest() {
        String actual = getBackTabModel.getMobilevaluemaxlen();
        Assert.assertEquals("10", actual);
    }
    @Test
    void getDatavalidatemobileTest() {
        String actual = getBackTabModel.getDatavalidatemobile();
        Assert.assertEquals("mobileNo", actual);
    }
    @Test
    void getEmaillabelTest() {
        String actual = getBackTabModel.getEmaillabel();
        Assert.assertEquals("E-mail Address", actual);
    }
    @Test
    void getEmailvalueTest() {
        String actual = getBackTabModel.getEmailvalue();
        Assert.assertEquals("Add E-mail Address", actual);
    }
    @Test
    void getDatavalidateemailTest() {
        String actual = getBackTabModel.getDatavalidateemail();
        Assert.assertEquals("emailaddressValidation", actual);
    }
    @Test
    void getGenderlabelTest() {
        String actual = getBackTabModel.getGenderlabel();
        Assert.assertEquals("Gender", actual);
    }
    @Test
    void getReasonforcallbacklabelTest() {
        String actual = getBackTabModel.getReasonforcallbacklabel();
        Assert.assertEquals("Reason for call back", actual);
    }
    @Test
    void getFeedbackcategorylabelTest() {
        String actual = getBackTabModel.getFeedbackcategorylabel();
        Assert.assertEquals("feedbackcategorylabel", actual);
    }
    @Test
    void getFeedbackcategorycommentTest() {
        String actual = getBackTabModel.getFeedbackcategorycomment();
        Assert.assertEquals("feedbackcategorycomment", actual);
    }
    @Test
    void getFeedbackcheckboxtxtTest() {
        String actual = getBackTabModel.getFeedbackcheckboxtxt();
        Assert.assertEquals("feedbackcheckboxtxt", actual);
    }
    @Test
    void getGenderOptionsTest() {
        Map<String, Object> newMap = getBackTabModel.getGenderOptions();
        Assert.assertTrue(newMap.containsKey("genderOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("genderOptionsList");
        String[] genderdropdownlabel = new String[]{"Male", "Female"};
        String[] genderdropdownvalue = new String[]{"male", "female"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(genderdropdownlabel[i], (String) objectMap.get("genderdropdownlabel"));
            Assert.assertEquals(genderdropdownvalue[i], (String) objectMap.get("genderdropdownvalue"));
        }
    }

    @Test
    void getReasonForCallOptionsTest() {
        Map<String, Object> newMap = getBackTabModel.getReasonForCallOptions();
        Assert.assertTrue(newMap.containsKey("reasonForCallOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("reasonForCallOptionsList");
        String[] resonlabel = new String[]{"Reason 1", "Reason 2"};
        String[] reasondropdownvalue = new String[]{"reason 1", "reason 2"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(resonlabel[i], (String) objectMap.get("resonlabel"));
            Assert.assertEquals(reasondropdownvalue[i], (String) objectMap.get("reasondropdownvalue"));
        }
    }


}
