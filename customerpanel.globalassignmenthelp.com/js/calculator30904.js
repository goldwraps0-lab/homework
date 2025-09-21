// changewords_order(group_unit = null, ass_id = null, p_cnt_sle =  null);
//global variables

var gUrgency = '';
var pricetotal = '';
var pricetotal_custom = '' ;
// root_url2 = 'http://192.168.1.30/customer_panel/api/';

$(document).on('change', '#urgency,.urgency', function () {
    gUrgency = $(this).val();
});
var CURRENT_FORM = '';
$(document).on('click', 'form', 'select', function () {
    CURRENT_FORM = $(this);
});
if (typeof (jsonOrderData) == 'undefined') jsonOrderData = {};

function changeurgency_order(doc_id, urgency) {
    if (gUrgency != '' && !urgency) {
        urgency = gUrgency;
    }
    if (urgency == '') {
        urgency = urgency_select
    }
    if (jsonOrderData.urgency) {
        urgency = jsonOrderData.urgency;
    }

    var form = new FormData();
    form.append('assignment_id', doc_id);
    form.append('urgency', urgency);
    form.append('type', "web");
    if(doc_id == ''){
        return false;
    }
    fetch(cpanel_url + "api/get_urgency", {
        method: "POST", // Adding body or contents to send 
        body: form
    }).then(function (response) {

        return response.text();
    }).then(function (a) {
        $("#urgency,.urgency",CURRENT_FORM).parent().show();
        $("#urgency,.urgency",CURRENT_FORM).html(a);
        if((webshortname == 'GAH' || webshortname == 'AD') && location.href.indexOf('blog/') > "-1"){
        	$(".calc_day_select").trigger("chosen:updated");
        	$(".calc_day_select").chosen();
        }
        $("#urgency_lode").html('');
        price_calculater_order();
    });
}

function ass_select(ass_id, group_unit, group_id, words, w, q) {
    console.log("ass_select");
    $('.error').hide();
    $(':input').css('border-bottom', '');
    $("#wait").css("display", "block");
    $(".overlays_ajax").css("display", "block");
    $('#assignment,.assignment',CURRENT_FORM).val(ass_id);
    //for get free quore form in assignment desk start code 
    $('#group_unit_hidden,.group_unit_hidden',CURRENT_FORM).val(group_unit);
    $('.orderform input[name=assignment_subject_nm]').removeAttr('id').addClass('assignment_subject_nm');
    $('.orderform .chosen-select').removeAttr('id').addClass('assignment_subject');
    $('.orderform .assignment_subject').css('color', 'rgb(29, 29, 29)');
  $('.assignment_subject_nm').val($(".assignment_subject option:selected").text().trim());
  //code end
    var pages_count_slected = $("#pages_count,.pages_count",CURRENT_FORM).val();
    if (pages_count_slected == null || pages_count_slected == '') {
        pages_count_slected = pages_null;
    }
  //  console.log($('.ass_group_list #assignment_subject_nm').val())
  
    //////////////// change word start
    if (group_id == 4) {
        var no_of_q = $('#no_of_q,.no_of_q',CURRENT_FORM).val();
        var no_of_w = $('#no_of_w,.no_of_w',CURRENT_FORM).val();
        if (no_of_q != '' && no_of_w != '') {
            var pages_count_slected = Math.ceil((no_of_q * no_of_w) / words);
            pages_count_slected = exact_page_count_get(pages_count_slected);
            $('#pages_count,.pages_count',CURRENT_FORM).val(pages_count_slected);
        } else {
            pages_count_slected = 1;
            $('#pages_count,.pages_count',CURRENT_FORM).val(pages_count_slected);
            if (('#no_of_q,.no_of_q',CURRENT_FORM).val() == '') {
                $('#no_of_q,.no_of_q',CURRENT_FORM).val(w);
            }
            if (('#no_of_w,.no_of_w',CURRENT_FORM).val() == '') {
                $('#no_of_w,.no_of_w',CURRENT_FORM).val(q);
            }
            var no_of_q_t = $("#no_of_q,.no_of_q option:selected",CURRENT_FORM).text();
            var no_of_q_w = $("#no_of_w,.no_of_w option:selected",CURRENT_FORM).text();
        }

        $('#q_w_calcu,.q_w_calcu',CURRENT_FORM).show();
        $('#pages_count_parent,.pages_count_parent',CURRENT_FORM).hide();
    } else {

        if (group_id != 11) {
            $('#pages_count_parent,.pages_count_parent',CURRENT_FORM).show();
        }


        $('#q_w_calcu,.q_w_calcu',CURRENT_FORM).hide();
        if (pages_count_slected == '') {
            pages_count_slected = '';
            if (group_id == 11) {
                $('#pages_count_parent,.pages_count_parent',CURRENT_FORM).hide();
                pages_count_slected = 1;
            }
            $('#pages_count,.pages_count',CURRENT_FORM).val(pages_count_slected)
        }
        //////////////// change word end
    }
    if (typeof (webshortname) != 'undefined' && webshortname == 'IAH_AU') {
        $('#assignment_subject,.assignment_subject',CURRENT_FORM).css('color', '');
          $('#pages_count,.pages_count',CURRENT_FORM).css('color', '');
    }else if(typeof (webshortname) != 'undefined' && (webshortname == 'GAH_AU' || webshortname == 'GAH')){
         $('#assignment_subject, #assignment_subject',CURRENT_FORM).css('color', 'rgb(29, 29, 29)');
          $('#pages_count,.pages_count',CURRENT_FORM).css('color', 'rgb(29, 29, 29)');
    } else {
        $('#assignment_subject, #assignment_subject',CURRENT_FORM).css('color', 'rgb(29, 29, 29)');
    }
    
    if((webshortname == 'GAH' || webshortname == 'AD') && location.href.indexOf('blog/') > "-1"){
        $(".calc_subject_select").trigger("chosen:updated");
        $(".calc_subject_select").chosen();
    }
    // console.log(pages_count_slected);
    var pages_count_txt = $("#pages_count,.pages_count option:selected",CURRENT_FORM).text();
    //$('#pages_count').val();

    changewords_order(group_unit, ass_id, pages_count_slected, urgency_select);

}

function changewords_order(group_unit, ass_id, p_cnt_sle) {
    console.log("changewords_order");
    var g_arr = group_unit.split('|');
    $('#lable_word').html(g_arr[0]);
    var sle = '<option value="" disabled>Select</option>';

    if (jsonOrderData.pages) p_cnt_sle = jsonOrderData.pages;

    var respages = JSON.parse(result_no_of_pages);

    $.each(respages, function (key, val) {

        var u_sec = '';
        if (g_arr.length > 1) {
            u_sec = ' / ' + val * words + g_arr[1];
        }
        var slected = '',
            no_of_pages = val,
            pages = g_arr[0];
        if (no_of_pages == 1) {
            var pages = g_arr[0];
            if (pages.trim() == 'Pages') {
                pages = 'Page';
            } else if (pages.trim() == 'Slides') {
                pages = 'Slide';
            }
        }
         if (pages == 'Poster') {
                pages = 'Pages / ' + pages;
            }

            if (pages == 'Leaflet') {

                pages = 'Pages / ' + pages;
            }
        if (p_cnt_sle) {
            if (no_of_pages == p_cnt_sle) {
                slected = 'selected';
            }
        }
        sle += '<option value="' + val + '" ' + slected + ' > ' + val + ' ' + pages + ' ' + u_sec + ' </option>';
    });

    $("#pages_count,.pages_count",CURRENT_FORM).html(sle);
    if((webshortname == 'GAH' || webshortname == 'AD') && location.href.indexOf('blog/') > "-1"){
        $(".calc_word_select").trigger("chosen:updated");
        $(".calc_word_select").chosen();
    }	
    var c = $("#pages_count,.pages_count option:selected",CURRENT_FORM).text(),
        dayslise_get = dayslise_get_value,
        urgency = $('#urgency,.urgency',CURRENT_FORM).val();
    if (urgency == '') {
        if (dayslise_get == '') {
            urgency = '';
        } else {
            urgency = dayslise_get;
        }
    }

    if (caclu_type == 1) {
        price_calculater();
    } else {
        changeurgency_order(ass_id, urgency, 1);
    }
}

function show_calculated_price(price, curr, res) {
    // console.log("show_calculated_price");
    if (!res) res = globalRes;
    if (!res.totalprice_custom) return false;
    $("#amountWarning").show();
    if (curr == 'USD') $("#amountWarning").hide();
    $("#order_currency").val(curr);
    $("#current_value").val(price);
    // var price = parseFloat((price * res.con_coefficient / 100)) + parseFloat(price);
   
    $('.basePrice',CURRENT_FORM).html(curr + ' ' + (res.totalprice_custom * price).toFixed(2));
    $('.offerPrice',CURRENT_FORM).html(curr + ' ' + (res.totalprice * price).toFixed(2));
    $('.discountAmount').html(curr + ' ' + (res.discountPrice * price).toFixed(2));
    $('.turnitinReport').html(curr + ' ');
    turnitin_free_amount(price, curr, (res.discountPrice * price).toFixed(2));
    if (typeof(webshortname) != 'undefined' && (webshortname == 'IAH_AU' || webshortname == 'AP' || webshortname == 'AD')) {  console.log(curr);
        $('#change_symbol').html(curr);
        $('.offerPrice',CURRENT_FORM).html((res.totalprice * price).toFixed(2));
    }
    if(webshortname == 'AD' && location.href == 'https://www.assignmentdesk.co.uk/pricing'){
        $('.offerPrice').html((res.totalprice * price).toFixed(2));
        $('.basePrice').html(curr + ' ' + (res.totalprice_custom * price).toFixed(2));
    }
   // coupon discount
   $(".discountPopup,.total-cashbck").hide();
   $(".hideOncoupon").show();
   cashbackAmt = 0;
   if (res.couponDiscountType) {
           $(".hideOncoupon").hide();
           $(".discountPopup").show();
           $(".offerDiscountDisplay").html(curr + ' ' + (res.discountPrice * price).toFixed(2));
           $(".couponDiscountDisplay").html(curr + ' ' + (res.couponDiscount * price).toFixed(2));
           afterCouponAmt = res.totalprice;
           res.discountPrice += res.couponDiscount;
           res.totalprice -= res.couponDiscount;
           currentCost = res.totalprice;
           calDiscountPer = ((afterCouponAmt - currentCost) / afterCouponAmt) * 100;

           $(".couponDiscountPercentage").html("Coupon Discount (" + calDiscountPer.toFixed() + "%)");
           $(".totalDiscountDisplay").html(curr + ' ' + (res.discountPrice * price).toFixed(2));
   }


   finalBasePrice = (res.totalprice_custom * price).toFixed(2);
   finalOfferPrice = (res.totalprice * price).toFixed(2);
   finalDiscountAmount = (res.discountPrice * price).toFixed(2);
   $('.basePrice',CURRENT_FORM).html(curr + ' ' + finalBasePrice);
   $('.offerPrice',CURRENT_FORM).html(   + finalOfferPrice);
   $('.discountAmount').html(curr + ' ' + finalDiscountAmount);
   $('.turnitinReport').html(curr + ' ');
   // console.log("cashbackAmt", cashbackAmt);
   // console.log("cashbackAmt1", parseFloat(finalDiscountAmount) + parseFloat(cashbackAmt));
   turnitin_free_amount(price, curr, parseFloat(finalDiscountAmount) + parseFloat(cashbackAmt));
}

globalRes = {};

function price_calculater_order() {
    service = $("#ass_group_list,.ass_group_list",CURRENT_FORM).val();
    if(service == ''){
        return false;
    }
    $('.file-type-error').hide();
    if(typeof(custom_discount) != 'undefined') $('.off',CURRENT_FORM).html(custom_discount + '% Off');
    console.log('price_calculater_order');
    right_cal = $("#right_cal").val();
    if (right_cal == 'order_now') {}

    addonprice = $("#assignment_subject option:selected,.assignment_subject option:selected",CURRENT_FORM).data('addonprice');
        //addonprice = $("#assignment_subject option:selected").data('addonprice')
    group_id = $("#ass_group_list option:selected,.ass_group_list option:selected",CURRENT_FORM).val();
    assignment = $("#assignment,.assignment",CURRENT_FORM).val();

    if (addonprice != '' || addonprice == 0) {
        $('.error').hide();
        $('#assignment_subject,.assignment_subject',CURRENT_FORM).css('border-bottom', '');
    }

    page = $("#pages_count,.pages_count",CURRENT_FORM).val();
    if (page == '' || page == null || page == undefined) {

        $('select[name=pages] option[value="1"]').attr("selected", "selected");
        $('#pages_count').val('1');
        if (typeof(webshortname) != 'undefined' && webshortname != 'IAH_AU') {
            $('#pages_count,.pages_count',CURRENT_FORM).css('color', 'rgb(29, 29, 29)');
        }
        page = 1;
    }
    
    groupIds = [8, 9, 10, 6, 7, 11];
    if ((urgency == '' || $.inArray(parseInt(group_id), groupIds) != -1) && !jsonOrderData.urgency) {

        $('#urgency option:last-child,.urgency option:last-child',CURRENT_FORM).attr("selected", "selected");
        $('#urgency,.urgency',CURRENT_FORM).css('color', 'rgb(29, 29, 29)');
        if (urgency.trim() == '') {
            urgency =  $('#urgency option:last-child,.urgency option:last-child',CURRENT_FORM).val();
        }
    }

    currencies = $("input[name=currency]").val();
    console.log(currencies)
    if (currencies == '' || currencies == undefined) {
        currencies = 1;
    }
    urgency = $("#urgency,.urgency",CURRENT_FORM).val();
    if (urgency == undefined || urgency.trim() == '') {
        urgency = $('#urgency option:last-child,.urgency option:last-child',CURRENT_FORM).val();
        $('#urgency option:last-child,.urgency option:last-child',CURRENT_FORM).prop("selected", true);
    }
    lavel = $("#lavel").val();
    root_url1 = $("#root_url").val();
    if (group_id == 11) {
        $('#pages_count_parent,.pages_count_parent',CURRENT_FORM).hide();
    }
    console.log(assignment, 'assignment_id=', group_id, 'pages=', page, 'currency=', currencies, 'urgency=', urgency);
    if (assignment == '' || group_id == undefined || group_id == '' || page == '' || currencies == '' || urgency == undefined || urgency == '') {
        // console.log(assignment, 'assignment_id=', group_id, 'pages=', page, 'currency=', currencies, 'urgency=', urgency);
        //$('.radio-toolbar').css('pointer-events','none');
        if ($('#Orderform').length) {
            // ValidateFrom($("#Orderform"));
        }

        setOrderSummaryZero();
        return false;
    }
    if(location.href != 'https://www.globalassignmenthelp.com.au/assignment-help'){  
        d_service = $("#ass_group_list option:selected",CURRENT_FORM).text();
        if(d_service == 'Editing | Proofreading'){
            $('.subject_list',CURRENT_FORM).hide();
            $("#get_subject,.get_subject",CURRENT_FORM).hide();
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
            $('#urgency_drop').css('width','100%');  
            $('.urgency_label').show();
            $('#urgency_drop').show();
            $('.upload_file_box',CURRENT_FORM).show();
        }
        if(d_service == 'Personal Statement'){
            $("#get_subject,.get_subject",CURRENT_FORM).hide();
            $('.subject_list',CURRENT_FORM).hide();
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
            $('.sub_label',CURRENT_FORM).hide();
            $('#urgency_drop').css('width','100%');
            $('.urgency_label').show();
            $('#urgency_drop').show();
        }
        if(d_service == 'Paraphrasing' || d_service == 'Summary Writing' || d_service == 'Portfolio'){
            $("#get_subject,.get_subject",CURRENT_FORM).hide();
            $('.subject_list',CURRENT_FORM).hide();
            $('.sub_label',CURRENT_FORM).hide();
            $("#get_pages,.get_pages",CURRENT_FORM).show();
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).show();
            $('#urgency_drop').show();
            // if(location.href.indexOf('assignment-help') > "-1"){
            //     $('#urgency_drop').css('width','100%');
            // }else{  
            //     $('#urgency_drop').css('width','');
            // }    
        }
        if(d_service == 'Online Exam | Question based test Papers'){
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
            $('#get_subject').show();
            if(webshortname != 'GAH_AU'){
                $('#get_subject').addClass('online-exam');
            }
            if(location.href.indexOf('assignment-help') > "-1"){
    
            }else{
                $('#pages_count_parent').addClass('online-exam');
                $('#urgency_drop').addClass('online-exam');
                $('#hide_resume').addClass('online-exam');
                $('#hide_urgency').addClass('online-exam');
            }
           
        } 
        if(d_service == 'Resume / CV Services'){
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
            $("#get_subject,.get_subject",CURRENT_FORM).show();
            $('.sub_label',CURRENT_FORM).show();
            $('#urgency_drop').css('width','100%');
            $('#urgency_drop').show();
        }
        if($.inArray(d_service, ['Plagiarism Report']) != '-1'){        
            $("#get_subject,.get_subject",CURRENT_FORM).hide();
            $('.subject_list',CURRENT_FORM).hide();
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
            $('#urgency_drop').css('width','100%');   
            $('.urgency_label').show();
            $('#urgency_drop').show();
            $('.upload_file_box',CURRENT_FORM).show();
        }
        if($.inArray(service, ['Assignment', 'Coursework', 'Homework', 'Term Paper', 'Research Paper', 'Research Proposal', 'Case Study', 'Report Writing', 'Dissertation', 'PHD Thesis', 'Dissertation Proposal', 'Business Plan', 'Essay', 'Multiple Choice Questions']) != '-1'){
            $('.urgency_label').hide();
            $("#get_subject,.get_subject",CURRENT_FORM).show();
        }
       
    }
    else{
        d_service = $("#ass_group_list option:selected, .ass_group_list option:selected",CURRENT_FORM).text();
        if(d_service == 'Editing | Proofreading' && $('#filewords',CURRENT_FORM).val() == ''){
            $('.subject_list',CURRENT_FORM).hide();
            $("#get_subject,.get_subject",CURRENT_FORM).hide();
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
           // $('#urgency_drop').css('width','100%');  
            $('.urgency_label').show();
            $('.upload_file_box',CURRENT_FORM).show();
        }
        if(d_service == 'Personal Statement'){
            $("#get_subject,.get_subject",CURRENT_FORM).hide();
            $('.subject_list',CURRENT_FORM).hide();
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
            $('.sub_label',CURRENT_FORM).hide();
          //s  $('#urgency_drop').css('width','100%');
            $('.urgency_label').show();
        }
        if(d_service == 'Paraphrasing' || d_service == 'Summary Writing' || d_service == 'Portfolio'){
            $("#get_subject,.get_subject",CURRENT_FORM).hide();
            $('.subject_list',CURRENT_FORM).hide();
            $('.sub_label',CURRENT_FORM).hide();
            $("#get_pages,.get_pages",CURRENT_FORM).show();
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).show();
            $('#urgency_drop').css('width','100%');
            // if(location.href.indexOf('assignment-help') > "-1"){
            //     
            // }else{  
            //     $('#urgency_drop').css('width','');
            // }    
        }
        if(d_service == 'Online Exam | Question based test Papers'){
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
            $('#get_subject').show();
            if(webshortname != 'GAH_AU'){
                $('#get_subject').addClass('online-exam');
            }
            if(location.href.indexOf('assignment-help') > "-1"){
    
            }else{
                $('#pages_count_parent').addClass('online-exam');
                $('#urgency_drop').addClass('online-exam');
                $('#hide_resume').addClass('online-exam');
                $('#hide_urgency').addClass('online-exam');
            }
           
        } 
        if(d_service == 'Resume / CV Services'){
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
            $("#get_subject,.get_subject",CURRENT_FORM).show();
            $('.sub_label',CURRENT_FORM).show();
            $('#urgency_drop').css('width','100%');
        }
        if($.inArray(d_service, ['Plagiarism Report']) != '-1' && $('#filewords',CURRENT_FORM).val() == ''){        
            $("#get_subject,.get_subject",CURRENT_FORM).hide();
            $('.subject_list',CURRENT_FORM).hide();
            $("#pages_count_parent,.pages_count_parent",CURRENT_FORM).hide();
            $('#urgency_drop').css('width','');   
            $('.urgency_label').show();
            $('.upload_file_box',CURRENT_FORM).show();
        }
        if($.inArray(service, ['Assignment', 'Coursework', 'Homework', 'Term Paper', 'Research Paper', 'Research Proposal', 'Case Study', 'Report Writing', 'Dissertation', 'PHD Thesis', 'Dissertation Proposal', 'Business Plan', 'Essay', 'Multiple Choice Questions']) != '-1'){
            $('.urgency_label').hide();
            $("#get_subject,.get_subject",CURRENT_FORM).show();
        }
        if($.inArray(service, ['PowerPoint Presentation', 'Leaflet', 'Poster']) != '-1'){
            $('#urgency_drop').css('width','100%');
        }
       
    }
  
    var form = new FormData();
    form.append('assignment_id', $("#assignment,.assignment",CURRENT_FORM).val());
    form.append('currencies', currencies);
    if (d_service == 'Editing | Proofreading' || d_service == 'Plagiarism Report') {
    if($('#filewords',CURRENT_FORM).val() == 0){        
        form.append('filewords', $("#pages_count,.pages_count",CURRENT_FORM).val()*250);
       // $('#filewords').val($("#pages_count,.pages_count",CURRENT_FORM).val()*250);
        $('#units').val($("#pages_count,.pages_count",CURRENT_FORM).val() + ' Pages / ' +  $("#pages_count,.pages_count",CURRENT_FORM).val()*250 +' Words');
    }
    else{
        form.append('filewords', $('#filewords',CURRENT_FORM).val());
    }
}
    form.append('ser_adv_op', 'Basic');
    form.append('site_name', webshortname);
    form.append('display_service', $("#ass_group_list option:selected").text());
    form.append('page', page);
    if(d_service == 'Plagiarism Report' || d_service == 'Editing | Proofreading'){
        form.append('words', $('#words',CURRENT_FORM).val());
    }else{
        form.append('words', $("#pages_count,.pages_count",CURRENT_FORM).val()*250);
    }
   
    form.append('addonprice', addonprice);
    form.append('urgency', $("#urgency,.urgency",CURRENT_FORM).val());
    form.append('service_group_id', group_id);
    form.append('type', 'web');
    if($("#banner-check").prop("checked") == true){
        form.append('code', $("#banner-check").val()); 
        $(".off").html(custom_discount + '%' + ' + 25% Off');
    }
    fetch(cpanel_url + "api/price_calculateNew", {
        method: "POST", // Adding body or contents to send 
        body: form
    }).then(function(response) {
        return response.text();
    }).then(function(a) { 
        $('.emptyHide').show();
        $("#full-loader").hide();
        if (typeof(a) != 'object')
            a = JSON.parse(a);
        $("#totalprice_custom").val(a.totalprice_custom);
        $("#totalprice").val(a.totalprice);
        $('#discountPrice').val(a.discountPrice);
        $("#curr_symbole_ajsx").val(a.symbole);
        $("#curr_position").val(a.curr_position);
        $("#symbole").val(a.symbole);
        pricetotal_custom = a.totalprice_custom;
        pricetotal = a.totalprice;
       
        if(d_service == 'Plagiarism Report' || d_service == 'Editing | Proofreading'){
            units = $('#units').val();
        }else{
             units = $('#pages_count,.pages_count option:selected',CURRENT_FORM).text()
             $("#words,.words",CURRENT_FORM).val(a.words);
        }        
      
        units = $('#units').val($("#pages_count,.pages_count",CURRENT_FORM).val() + ' Pages / ' +  $("#pages_count,.pages_count",CURRENT_FORM).val()*250 +' Words');
        if($("#ass_group_list").val() == 4){
            units =  $(".no_of_q option:selected").text() + ' / ' + $(".no_of_w option:selected").text()
        }
       // $('#units,.units',CURRENT_FORM).val(units);
        //insert values into order summary 
        $("#usdAmount").text(a.totalprice);
        var price = $("#currency_values option:selected").val();
        var curr = $("#currency_values option:selected").text();
        if (readCookie('currency_data')) {
            currency_data = JSON.parse(atob(readCookie('currency_data')));
            price = currency_data.currency_value;
            curr = currency_data.order_currency;
        } else {
            price = 1;
            curr = 'USD';
        }
        if ($("#currency_values option:selected").length == 0) {

        }

        if (typeof(webshortname) != 'undefined' && webshortname == 'IAH_AU') {

        }
        if(webshortname == 'GAH'){
            if(d_service == 'PowerPoint Presentation'){
                $('.form-page').text($("#pages_count option:selected").val() + ' Slide');
            }else{
                $('.form-page').text($("#pages_count option:selected").val() + ' Page');
            }
            $('.form-days').text($("#urgency option:selected").text() + 'Delivery');
        }
        globalRes = a;
       
        show_calculated_price(price, curr, a);
        $('.urgency_name').html($('#urgency option:selected').text());
        $("#wait").css("display", "none");
        $(".overlays_ajax").css("display", "none");
        $("#calculator_contain").html(a);
        $("#wait").css("display", "none");
        $(".overlays_ajax").css("display", "none");


    });
}

function show_total() {
    var a = $("#totalprice").val();
    var c = $("#curr_position").val();
    if (a > 0) {
        var b = $("#curr_symbole_ajsx").val();
    } else {
        var b = '';
    }
    $("#totx").html(a), "pre" == c ? ($(".curr_show_pre").html(b), $(".curr_show_post").html("")) : "post" == c && ($(".curr_show_post").html(b), $("#curr_show_pre").html(""));
}

function get_subject_list(d, root_url, assignment_subject_nm) {

    var g_id = $(d).val();
    var unit_tag = $('option:selected', d).attr('unit_tag');
    console.log(d,'test',unit_tag);
    if($(d).hasClass('ass_group_list')){
        if (!assignment_subject_nm) assignment_subject_nm = $(".ass_group_list option:selected",CURRENT_FORM).text().trim();
    }
    else{
        if (!assignment_subject_nm) assignment_subject_nm = $("#ass_group_list option:selected",CURRENT_FORM).text().trim();
    }
   
    var assignmentName = $('option:selected', d).text();
        $('#assignment_name,.assignment_name',CURRENT_FORM).val(assignmentName);
    service_group_name = assignment_subject_nm;

    if (jsonOrderData.assignment_subject_nm) {
        service_group_name = jsonOrderData.assignment_subject_nm;
    }

    if (g_id) {
        $("#wait").css("display", "block");
        $(".overlays_ajax").css("display", "block");
        var form = new FormData();
        form.append('g_id', g_id);
        form.append('unit_tag', unit_tag);
        form.append('assignment_subject_nm', assignment_subject_nm);
        form.append('urgency', ' ');
        form.append('service_group_id', g_id);
        // console.log(service_group_name);
        form.append('service_group_name', service_group_name);
        form.append('type', 'web');
        fetch(cpanel_url + "api/get_subjects", {
            method: "POST", // Adding body or contents to send 
            body: form
        }).then(function (response) {
            return response.text();
        }).then(function (text) {
            $('#get_subject,.get_subject',CURRENT_FORM).html(text);
            unit_tag = $("#ass_group_list,.ass_group_list option:selected").attr('unit_tag');
            if (unit_tag !== undefined) {
                if (unit_tag.trim() == 'Que. | Word/Que.') {
                    $('.sPage').html(unit_tag);
                    $(document).find('#questions').append('<label>Select Urgency</label>')
                } else {
                    $('.sPage').html(unit_tag.replace('|', '/').replace(/ /g, ''));
                }
            }
            
            // if(typeof (webshortname) != 'undefined'){
            //     groupIds = [8,9,10,6,7,12,17];
            //     if($.inArray(parseInt(g_id),groupIds) != -1){
            //         $("#get_subject,.get_subject",CURRENT_FORM).hide();
            //         $("#get_pages,.get_pages",CURRENT_FORM).show();
            //     } else {
            //         if (g_id.trim() == 11) {
            //             $('#hide_resume').css('display', 'none');


            //         } else {
            //             $("#get_subject,.get_subject",CURRENT_FORM).show();
            //             //$('#hide_urgency').css('width', '48%');
            //         }
            //         $("#get_pages,.get_pages",CURRENT_FORM).hide();
            //         //$("#pages_count").val('');
            //     }
            // }
            $('.orderform .assignment_subject').css('color', 'rgb(29, 29, 29)');

        });
    }
}

function exact_page_count_get(pages_count_slected) {
    var cc = 0;
    $("#pages_count option,.pages_count option",CURRENT_FORM).each(function () {
        if ($(this).val() >= pages_count_slected && cc == 0) {
            cc = $(this).val();
        }
    });
    if (cc == 0) {
        cc = 1;
    }
    return cc;
}

function caclulate_words(words, d) {
    
    var no_of_q = $('#no_of_q,.no_of_q',CURRENT_FORM).val();
    var no_of_w = $('#no_of_w,.no_of_w',CURRENT_FORM).val();

    if (no_of_q != '' && no_of_w != '') {

        var pages_count_slected = Math.ceil((no_of_q * no_of_w) / words);
        if (pages_count_slected > $('#pages_count option:last-child,.pages_count option:last-child',CURRENT_FORM).val()) {
            $("#pages_count option:last,.pages_count option:last",CURRENT_FORM).attr("selected", "selected");
            pages_count_slected = $('#pages_count option:last-child,.pages_count option:last-child',CURRENT_FORM).val();
        } else {
            pages_count_slected = exact_page_count_get(pages_count_slected);
            
        }
        $('#pages_count,.pages_count',CURRENT_FORM).val(pages_count_slected);
        var ass_id = $('.assignment,#assignment',CURRENT_FORM).val();
        var group_unit = $('.group_unit_hidden,#group_unit_hidden',CURRENT_FORM).val();
        if(group_unit != "")
        changewords_order(group_unit, ass_id, pages_count_slected);
    }
}

function turnitin_free_amount(currencies, b, discount) {
    var turnitin_cost = (7.50 * currencies).toFixed(2);
    $('.turnitinReport').html('(' + b + ' ' + turnitin_cost + ')');
    $('#turntin').val(turnitin_cost);
    var saveAmount = parseFloat(discount) + parseFloat(turnitin_cost);
    $('.saveAmount').html(b + ' ' + saveAmount.toFixed(2));
}

function show_total_after_turnitun(currencies) {
    var a = $("#totalprice").val(),
        b = $("#curr_symbole_ajsx").val(),
        c = $("#curr_position").val(),
        d = $("#turnitin_report_price").val(),
        e = parseFloat(a) + parseFloat(d);
    e = e.toFixed(2);
    turnitin_free_amount(currencies, b, 1);
    "pre" == c ? (f = b + ' ' + e, $("#tot_price_after_turnitin").html(f)) : "post" == c && (g = e + ' ' + b, $("#tot_price_after_turnitin").html(g));
}

function setOrderSummaryZero() {
    $('.emptyHide').hide();
    $('.offerPrice').text(static_price);
    $('.basePrice').text('0');
    if ($('input[name=currency]').length > 1) {
        var symbole = $('input[name=currency]').data('symbol');
        if (order_currency) {
            symbole = order_currency;
        }
        $('.basePrice').html(symbole + ' 0');
    }
}

//========= Words =======

$('#ass_group_list,.ass_group_list',CURRENT_FORM).change(function () {
    console.log("#ass_group_list") 
    if($('#ass_group_list,.ass_group_list',CURRENT_FORM).val() == '4 '){
        no_of_q_len = $('#no_of_q,.no_of_q option',CURRENT_FORM).length;
        if (no_of_q_len < 3) {
            var no_of_q = '';
            for (i = q_default; i < 50; i++) {
                sle_q = '';
                if (question_get == i) {
                    sle_q = 'selected';
                }
                no_of_q += '<option ' + sle_q + ' value=' + i + '>' + i + ' Questions </option>';
            }
    
        }
        var no_of_w_len = $('#no_of_w,.no_of_w option',CURRENT_FORM).length;
        if (no_of_w_len < 3) {
    
            var no_of_w = '';
            w_default = 50;
            for (i = w_default; i < 5000; i) {
                sle_w = '';
                if (words_get == i) {
                    sle_w = 'selected';
                }
                no_of_w += '<option ' + sle_w + ' value=' + i + '>' + i + ' Words/Question </option>';
                i = i + w_default;
            }
        }
        $('#no_of_q,.no_of_q option',CURRENT_FORM).css('color', 'rgb(29, 29, 29)');
        $('#no_of_w,.no_of_w option',CURRENT_FORM).css('color', 'rgb(29, 29, 29)');
        $('#no_of_q,.no_of_q option',CURRENT_FORM).html(no_of_q).attr('onchange', caclulate_words(words_get, this));
        $('#no_of_w,.no_of_w option',CURRENT_FORM).html(no_of_w).attr('onchange', caclulate_words(words_get, this));
        $('.calLoadImg').attr('src', $('.calLoadImg').attr('data-src'));
    }
   
});


// $(document).on('change', function () {
//     $(document).find("select").change(function () {
//         // var ass_id = $('.assignment').val();
//         // var group_unit = $('.group_unit_hidden').val();
//         // changewords_order(group_unit, ass_id, 1);
//         $(document).find("select option[value='']").hide();
//     })
// });
var currentTime = new Date();
var currentOffset = currentTime.getTimezoneOffset();
var ISTOffset = 330; // IST offset UTC +5:30
var ISTTime = new Date(currentTime.getTime() + (ISTOffset + currentOffset) * 60000);
// ISTTime now represents the time in IST coordinates
var hoursIST = ISTTime.getHours()
var minutesIST = ISTTime.getMinutes()
//console.log("<b>" + hoursIST + ":" + minutesIST + " " + "</b>");
if (hoursIST < 6) {
    $(document).ajaxStop(function () {
        $(document).find("option[value=60h]").hide()
    });
}

// $(document).ready(function () {
//     // if(getCookie("webHost") == 'GAH_AU'){
//     //     //$("#ass_group_list").trigger('change');
//     // $('#ass_group_list').css('color', 'rgb(29, 29, 29)');
//     // }
    
//     // if(webshortname != 'IAH'){
//     //     $('#ass_group_list').css('color', 'rgb(29, 29, 29)');
//     // }
    
//     no_of_q_len = $('#no_of_q,.no_of_q option',CURRENT_FORM).length;
//     if (no_of_q_len < 3) {
//         var no_of_q = '<option  selected  value="1" > 1 Question</option> <option  value="2" > 2 Question</option> <option  value="3" > 3 Question</option> <option  value="4" > 4 Question</option> <option  value="5" > 5 Question</option> <option  value="6" > 6 Question</option> <option  value="7" > 7 Question</option> <option  value="8" > 8 Question</option> <option  value="9" > 9 Question</option> <option  value="10" > 10 Question</option> <option  value="11" > 11 Question</option> <option  value="12" > 12 Question</option> <option  value="13" > 13 Question</option> <option  value="14" > 14 Question</option> <option  value="15" > 15 Question</option> <option  value="16" > 16 Question</option> <option  value="17" > 17 Question</option> <option  value="18" > 18 Question</option> <option  value="19" > 19 Question</option> <option  value="20" > 20 Question</option> <option  value="21" > 21 Question</option> <option  value="22" > 22 Question</option> <option  value="23" > 23 Question</option> <option  value="24" > 24 Question</option> <option  value="25" > 25 Question</option> <option  value="26" > 26 Question</option> <option  value="27" > 27 Question</option> <option  value="28" > 28 Question</option> <option  value="29" > 29 Question</option> <option  value="30" > 30 Question</option> <option  value="31" > 31 Question</option> <option  value="32" > 32 Question</option> <option  value="33" > 33 Question</option> <option  value="34" > 34 Question</option> <option  value="35" > 35 Question</option> <option  value="36" > 36 Question</option> <option  value="37" > 37 Question</option> <option  value="38" > 38 Question</option> <option  value="39" > 39 Question</option> <option  value="40" > 40 Question</option> <option  value="41" > 41 Question</option> <option  value="42" > 42 Question</option> <option  value="43" > 43 Question</option> <option  value="44" > 44 Question</option> <option  value="45" > 45 Question</option> <option  value="46" > 46 Question</option> <option  value="47" > 47 Question</option> <option  value="48" > 48 Question</option> <option  value="49" > 49 Question</option> ';
//     }
//     var no_of_w_len = $('#no_of_w,.no_of_w option',CURRENT_FORM).length;
//     if (no_of_w_len < 3) {
//         no_of_w = '<option  selected  value="50" > 50 Words/Question</option> <option  value="100" > 100 Words/Question</option> <option  value="150" > 150 Words/Question</option> <option  value="200" > 200 Words/Question</option> <option  value="250" > 250 Words/Question</option> <option  value="300" > 300 Words/Question</option> <option  value="350" > 350 Words/Question</option> <option  value="400" > 400 Words/Question</option> <option  value="450" > 450 Words/Question</option> <option  value="500" > 500 Words/Question</option> <option  value="550" > 550 Words/Question</option> <option  value="600" > 600 Words/Question</option> <option  value="650" > 650 Words/Question</option> <option  value="700" > 700 Words/Question</option> <option  value="750" > 750 Words/Question</option> <option  value="800" > 800 Words/Question</option> <option  value="850" > 850 Words/Question</option> <option  value="900" > 900 Words/Question</option> <option  value="950" > 950 Words/Question</option> <option  value="1000" > 1000 Words/Question</option> <option  value="1050" > 1050 Words/Question</option> <option  value="1100" > 1100 Words/Question</option> <option  value="1150" > 1150 Words/Question</option> <option  value="1200" > 1200 Words/Question</option> <option  value="1250" > 1250 Words/Question</option> <option  value="1300" > 1300 Words/Question</option> <option  value="1350" > 1350 Words/Question</option> <option  value="1400" > 1400 Words/Question</option> <option  value="1450" > 1450 Words/Question</option> <option  value="1500" > 1500 Words/Question</option> <option  value="1550" > 1550 Words/Question</option> <option  value="1600" > 1600 Words/Question</option> <option  value="1650" > 1650 Words/Question</option> <option  value="1700" > 1700 Words/Question</option> <option  value="1750" > 1750 Words/Question</option> <option  value="1800" > 1800 Words/Question</option> <option  value="1850" > 1850 Words/Question</option> <option  value="1900" > 1900 Words/Question</option> <option  value="1950" > 1950 Words/Question</option> <option  value="2000" > 2000 Words/Question</option> <option  value="2050" > 2050 Words/Question</option> <option  value="2100" > 2100 Words/Question</option> <option  value="2150" > 2150 Words/Question</option> <option  value="2200" > 2200 Words/Question</option> <option  value="2250" > 2250 Words/Question</option> <option  value="2300" > 2300 Words/Question</option> <option  value="2350" > 2350 Words/Question</option> <option  value="2400" > 2400 Words/Question</option> <option  value="2450" > 2450 Words/Question</option> <option  value="2500" > 2500 Words/Question</option> <option  value="2550" > 2550 Words/Question</option> <option  value="2600" > 2600 Words/Question</option> <option  value="2650" > 2650 Words/Question</option> <option  value="2700" > 2700 Words/Question</option> <option  value="2750" > 2750 Words/Question</option> <option  value="2800" > 2800 Words/Question</option> <option  value="2850" > 2850 Words/Question</option> <option  value="2900" > 2900 Words/Question</option> <option  value="2950" > 2950 Words/Question</option> <option  value="3000" > 3000 Words/Question</option> <option  value="3050" > 3050 Words/Question</option> <option  value="3100" > 3100 Words/Question</option> <option  value="3150" > 3150 Words/Question</option> <option  value="3200" > 3200 Words/Question</option> <option  value="3250" > 3250 Words/Question</option> <option  value="3300" > 3300 Words/Question</option> <option  value="3350" > 3350 Words/Question</option> <option  value="3400" > 3400 Words/Question</option> <option  value="3450" > 3450 Words/Question</option> <option  value="3500" > 3500 Words/Question</option> <option  value="3550" > 3550 Words/Question</option> <option  value="3600" > 3600 Words/Question</option> <option  value="3650" > 3650 Words/Question</option> <option  value="3700" > 3700 Words/Question</option> <option  value="3750" > 3750 Words/Question</option> <option  value="3800" > 3800 Words/Question</option> <option  value="3850" > 3850 Words/Question</option> <option  value="3900" > 3900 Words/Question</option> <option  value="3950" > 3950 Words/Question</option> <option  value="4000" > 4000 Words/Question</option> <option  value="4050" > 4050 Words/Question</option> <option  value="4100" > 4100 Words/Question</option> <option  value="4150" > 4150 Words/Question</option> <option  value="4200" > 4200 Words/Question</option> <option  value="4250" > 4250 Words/Question</option> <option  value="4300" > 4300 Words/Question</option> <option  value="4350" > 4350 Words/Question</option> <option  value="4400" > 4400 Words/Question</option> <option  value="4450" > 4450 Words/Question</option> <option  value="4500" > 4500 Words/Question</option> <option  value="4550" > 4550 Words/Question</option> <option  value="4600" > 4600 Words/Question</option> <option  value="4650" > 4650 Words/Question</option> <option  value="4700" > 4700 Words/Question</option> <option  value="4750" > 4750 Words/Question</option> <option  value="4800" > 4800 Words/Question</option> <option  value="4850" > 4850 Words/Question</option> <option  value="4900" > 4900 Words/Question</option> <option  value="4950" > 4950 Words/Question</option> '
//     }
//     $('#no_of_q,.no_of_q',CURRENT_FORM).html(no_of_q).attr('onchange', "caclulate_words('250', this)").attr('name','no_of_q');
//     $('#no_of_w,.no_of_w',CURRENT_FORM).html(no_of_w).attr('onchange', "caclulate_words('250', this)").attr('name','no_of_w');
//     $('.calLoadImg').attr('src', $('.calLoadImg').attr('data-src'));
// });

// if(performance.navigation.type == 2){ 
//     setTimeout(() => {
//      $('#pages_count,.pages_count',CURRENT_FORM).append(`<option selected> Select Pages </option>`);
//      $('#urgency,.urgency',CURRENT_FORM).append(`<option selected> Select Urgency </option>`);
//     }, 2000);
//  }
