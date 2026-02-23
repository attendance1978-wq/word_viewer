var DocsViewer = (function(){

    function open(file, container){

        if(!file) return;

        var ext = file.name.split('.').pop().toLowerCase();

        container.innerHTML = "";

        if(ext === "docx"){
            openDocx(file, container);
        }
        else if(ext === "pdf"){
            openPDF(file, container);
        }
        else if(ext === "txt"){
            openText(file, container);
        }
        else if(ext === "jpg" || ext === "png" || ext === "jpeg"){
            openImage(file, container);
        }
        else{
            container.innerHTML = "Unsupported file type";
        }

    }

    function openDocx(file, container){

        var reader = new FileReader();

        reader.onload = function(e){

            JSZip.loadAsync(e.target.result)
            .then(zip => zip.file("word/document.xml").async("string"))
            .then(xml => {

                var parser = new DOMParser();
                var xmlDoc = parser.parseFromString(xml, "text/xml");

                var paragraphs = xmlDoc.getElementsByTagName("w:t");

                var html = "";

                for(var i=0;i<paragraphs.length;i++){
                    html += paragraphs[i].textContent + " ";
                }

                container.innerHTML = "<div>"+html+"</div>";

            });

        };

        reader.readAsArrayBuffer(file);

    }

    function openPDF(file, container){

        var url = URL.createObjectURL(file);

        var iframe = document.createElement("iframe");

        iframe.src = url;
        iframe.width = "100%";
        iframe.height = "600px";

        container.appendChild(iframe);

    }

    function openText(file, container){

        var reader = new FileReader();

        reader.onload = function(e){
            container.innerHTML = "<pre>"+e.target.result+"</pre>";
        };

        reader.readAsText(file);

    }

    function openImage(file, container){

        var url = URL.createObjectURL(file);

        var img = document.createElement("img");

        img.src = url;
        img.style.maxWidth = "100%";

        container.appendChild(img);

    }

    return {
        open: open
    };

})();
