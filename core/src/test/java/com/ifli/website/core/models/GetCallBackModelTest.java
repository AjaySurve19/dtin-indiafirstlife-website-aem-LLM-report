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
public class GetCallBackModelTest {
    private final AemContext aemContext=new AemContext();

    GetCallBackModel getCallBackModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(GetCallBackModel.class);
        aemContext.load().json("/com/ifli/website/core/models/GetCallBackModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/getacallbackdata");
        getCallBackModel=resource.adaptTo(GetCallBackModel.class);
    }

    @Test
    void getHiddeninputTest() {
        String actual = getCallBackModel.getHiddeninput();
        Assert.assertEquals("Existing Form", actual);
    }

    @Test
    void getButtonListTest() {
        Map<String, Object> newMap = getCallBackModel.getButtonOptions();
        Assert.assertTrue(newMap.containsKey("buttonOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("buttonOptionsList");
        String[] multitab = new String[]{"Mobile", "Email", "Policy No"};
        String[] check = new String[]{"on", "off", "off"};
        String[] labeltext = new String[]{"Mobile", "Email-Address", "Policy No"};
        String[] inputplace = new String[]{"9999-9999", "Add E-mail Address", "879879846465"};
        String[] dataattribute = new String[]{"mobileNo", "emailaddressValidation", "policyNumber"};
        String[] maxlengthvalid = new String[]{"10", "10", "8"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(multitab[i], (String) objectMap.get("multitab"));
            Assert.assertEquals(check[i], (String) objectMap.get("check"));
            Assert.assertEquals(labeltext[i], (String) objectMap.get("labeltext"));
            Assert.assertEquals(inputplace[i], (String) objectMap.get("inputplace"));
            Assert.assertEquals(dataattribute[i], (String) objectMap.get("dataattribute"));
            Assert.assertEquals(maxlengthvalid[i], (String) objectMap.get("maxlengthvalid"));
        }
    }

    @Test
    void getEmaillabelTest() {
        String actual = getCallBackModel.getEmaillabel();
        Assert.assertEquals("Email ID", actual);
    }

    @Test
    void getEmailvalueTest() {
        String actual = getCallBackModel.getEmailvalue();
        Assert.assertEquals("johndoe@gmail.com", actual);
    }

    @Test
    void getMobilelabelTest() {
        String actual = getCallBackModel.getMobilelabel();
        Assert.assertEquals("Mobile", actual);
    }

    @Test
    void getMobilevalueTest() {
        String actual = getCallBackModel.getMobilevalue();
        Assert.assertEquals("99994561325", actual);
    }

    @Test
    void getPolicylabelTest() {
        String actual = getCallBackModel.getPolicylabel();
        Assert.assertEquals("Policy No", actual);
    }

    @Test
    void getPolicyvalueTest() {
        String actual = getCallBackModel.getPolicyvalue();
        Assert.assertEquals("979846465", actual);
    }

    @Test
    void getDateofbirthlabelTest() {
        String actual = getCallBackModel.getDateofbirthlabel();
        Assert.assertEquals("Enter Date of Birth", actual);
    }

    @Test
    void getFetchdetailsbtnTest() {
        String actual = getCallBackModel.getFetchdetailsbtn();
        Assert.assertEquals("Fetch Details", actual);
    }

    @Test
    void getReasonforcallbacklabeltextTest() {
        String actual = getCallBackModel.getReasonforcallbacklabeltext();
        Assert.assertEquals("Reason for call back", actual);
    }

    @Test
    void getInputFieldsTest() {
        Map<String, Object> newMap = getCallBackModel.getInputFields();
        Assert.assertTrue(newMap.containsKey("inputFieldList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("inputFieldList");
        String[] concerndropdownlabel = new String[]{"Category 1", "Category 2"};
        String[] concerndropdownvalue = new String[]{"category 1", "category 2"};
        String[] concerncategorydatakey = new String[]{"key 1", "key 2"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(concerndropdownlabel[i], (String) objectMap.get("concerndropdownlabel"));
            Assert.assertEquals(concerndropdownvalue[i], (String) objectMap.get("concerndropdownvalue"));
            Assert.assertEquals(concerncategorydatakey[i], (String) objectMap.get("concerncategorydatakey"));
        }
    }

    @Test
    void getFeedbackcategorylabelTest() {
        String actual = getCallBackModel.getFeedbackcategorylabel();
        Assert.assertEquals("feedbackcategorylabel", actual);
    }

    @Test
    void getFeedbackcategorycommentTest() {
        String actual = getCallBackModel.getFeedbackcategorycomment();
        Assert.assertEquals("feedbackcategorycomment", actual);
    }

    @Test
    void getFeedbackcheckboxtxtTest() {
        String actual = getCallBackModel.getFeedbackcheckboxtxt();
        Assert.assertEquals("feedbackcheckboxtxt", actual);
    }

    @Test
    void getGetbackbtnTest() {
        String actual = getCallBackModel.getGetbackbtn();
        Assert.assertEquals("Get a call back", actual);
    }

    @Test
    void getBookslotbtnTest() {
        String actual = getCallBackModel.getBookslotbtn();
        Assert.assertEquals("Book a time slot", actual);
    }

    @Test
    void getCalenderdatakeyTest() {
        String actual = getCallBackModel.getCalenderdatakey();
        Assert.assertEquals("calenderdatakey", actual);
    }

    @Test
    void getFetchbtnkeyTest() {
        String actual = getCallBackModel.getFetchbtnkey();
        Assert.assertEquals("fetchbtnkey", actual);
    }

    @Test
    void getReasondatakeyTest() {
        String actual = getCallBackModel.getReasondatakey();
        Assert.assertEquals("reasondatakey", actual);
    }

    @Test
    void getPolicynodatakeyTest() {
        String actual = getCallBackModel.getPolicynodatakey();
        Assert.assertEquals("policynodatakey", actual);
    }

    @Test
    void getBtndatakeyTest() {
        String actual = getCallBackModel.getBtndatakey();
        Assert.assertEquals("btndatakey", actual);
    }

    @Test
    void getBooktimedatakeyTest() {
        String actual = getCallBackModel.getBooktimedatakey();
        Assert.assertEquals("booktimedatakey", actual);
    }

}
