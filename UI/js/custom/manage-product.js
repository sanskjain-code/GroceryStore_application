var productModal = $("#productModal");
    $(function () {

        //JSON data by API call
        $.get(productListApiUrl, function (response) {
            if(response) {
                var table = '';
                $.each(response, function(index, product) {
                    table += '<tr data-id="'+ product.product_id +'" data-name="'+ product.name +'" data-unit="'+ product.uom_id +'" data-price="'+ product.price_per_unit +'">' +
                        '<td>'+ product.name +'</td>'+
                        '<td>'+ product.uom_name +'</td>'+
                        '<td>'+ product.price_per_unit +'</td>'+
                        '<td>' 
                        +'<span class="btn btn-xs btn-primary edit-product">Edit</span> ' +
                        '<span class="btn btn-xs btn-danger delete-product">Delete</span>' +
                        '</td></tr>';
                });
                $("table").find('tbody').empty().html(table);
            }
        });
    });

    // Save Product
    $(document).ready(function () {
        $("#saveProduct").on("click", function () {
            console.log("Save button clicked");
            var data = $("#productForm").serializeArray();
            var requestPayload = {
                product_name: null,
                uom_id: null,
                price_per_unit: null
            };

            for (var i = 0; i < data.length; i++) {
                var element = data[i];
                switch (element.name) {
                    case 'name':
                        requestPayload.product_name = element.value;
                        break;
                    case 'uoms':
                        requestPayload.uom_id = element.value;
                        break;
                    case 'price':
                        requestPayload.price_per_unit = element.value;
                        break;
                }
            }
            var productId = $("#product_id").val();
            if (productId) {
                requestPayload.product_id = productId;
                console.log("Updating product:", requestPayload);
                callApi("PUT", productUpdateApiUrl, {
                    'data': JSON.stringify(requestPayload)
                });
            } else {
                console.log("Adding product:", requestPayload);
                callApi("POST", productSaveApiUrl, {
                    'data': JSON.stringify(requestPayload)
                });
            }
        });
    });
    var selectedUomId = '';

    $(document).on("click", ".edit-product", function () {
        var tr = $(this).closest('tr');

        // Get existing product details
        $("#product_id").val(tr.data('id'));
        $("#name").val(tr.data('name'));
        $("#price").val(tr.data('price'));

        selectedUomId = tr.data('unit');

        // Change modal title
        productModal.find('.modal-title').text('Edit Product');

        // Open modal
        productModal.modal('show');
    });

    $(document).on("click", ".delete-product", function (){
        var tr = $(this).closest('tr');
        var data = {
            product_id : tr.data('id')
        };
        var isDelete = confirm("Are you sure to delete "+ tr.data('name') +" item?");
        if (isDelete) {
            callApi("POST", productDeleteApiUrl, data);
        }
    });

    productModal.on('hide.bs.modal', function(){
        $("#product_id").val('');
        $("#name, #uoms, #price").val('');

        selectedUomId = '';
        productModal.find('.modal-title').text('Add New Product');
    });

    productModal.on('show.bs.modal', function(){
        //JSON data by API call
        $.get(uomListApiUrl, function (response) {
            if(response) {
                var options = '<option value="">--Select--</option>';
                $.each(response, function(index, uom) {
                    options += '<option value="'+ uom.uom_id +'">'+ uom.uom_name +'</option>';
                });
                $("#uoms").empty().html(options);
                $("#uoms").val(selectedUomId);
            }
        });
    });