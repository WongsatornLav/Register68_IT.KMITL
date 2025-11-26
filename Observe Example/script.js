fetch("CamperToBeIT.json")
        .then(response => response.json())
        .then(data => {
            let std_data = document.getElementById("std_card");
            data.forEach(student => {
                let card = document.createElement("div");
                card.className = "card";

                let head_info = document.createElement("div");
                head_info.className = "head_info";

                let detail_info = document.createElement("div");
                detail_info.className = "info";

                let text_detail_info = document.createElement("p");
                text_detail_info.className = "card-text";
                text_detail_info.innerHTML = `ข้อมูลส่วนตัว`;

                //ชื่อบ้าน | ชื่อเล่น
                let heading = document.createElement("h2");
                heading.className = "heading";
                heading.textContent = `${student.บ้าน} | N'${student.ชื่อเล่น}`;
                //--------------//

                let imgContainer = document.createElement("div");
                imgContainer.className = "img-container";
                
                //image
                let img = document.createElement("img");
                img.className = "card-img-top";

                let text = student.รูปถ่าย;
                let i = 0;
                let img_link = "";

                while (i < text.length) {
                    if (text[i] === 'h' && text[i+1] === 't' && text[i+2] === 't') {
                        while (i < text.length && text[i] !== ')') {
                            img_link += text[i];
                            i++;
                        }
                        break;
                    }
                    i++;
                }
                console.log(img_link);
                img.src = `${img_link}`;
                img.alt = "Student Photo";
                //--------------//

                let line0 = document.createElement("hr");
                let line1 = document.createElement("hr");
                let line2 = document.createElement("hr");
                let line3 = document.createElement("hr");
                let line4 = document.createElement("hr");
                let line5 = document.createElement("hr");
                let line6 = document.createElement("hr");
                let line7 = document.createElement("hr");
                let line8 = document.createElement("hr");
                let line9 = document.createElement("hr");

                let table = document.createElement("table");
                    table.className = "card-table";
                    function row(label, value) {
                        let row = document.createElement("tr");

                        let labelCell = document.createElement("th");
                        labelCell.textContent = label;

                        let valueCell = document.createElement("td");
                        valueCell.textContent = value;

                        row.appendChild(labelCell);
                        row.appendChild(valueCell);
                        table.appendChild(row);
                    }
                    // add table rows function
                    row("ชื่อ นามสกุล ชื่อเล่น", `${student.คำนำหน้า}${student.ชื่อจริง} ${student.นามสกุล} | ${student.ชื่อเล่น}`);
                    row("เบอร์โทรศัพท์", `${student.phone}`);
                    row("ศาสนา / หมู่เลือด", `ศาสนา: ${student.ศาสนา} / หมู่เลือด: ${student.หมู่โลหิต}`);
                    row("วันเกิด", `${student.วันเดือนปีเกิด} | อายุ : ${student.อายุ} ปี`);
                    row("ระดับชั้น / ภูมิภาค", `${student.ระดับชั้น} / ${student.ภูมิภาค}`);
                    row("สถานศึกษา", `${student.ชื่อสถานศึกษา}`);
                    row("ประวัติแพ้ยา / โรคประจำตัว", `${student.ยาที่แพ้} / ${student.โรคประจำตัว}`);
                    row("ประวัติแพ้อาหาร / ข้อจำกัดอาหาร", `${student.อาหารที่แพ้} / ${student.ข้อจำกัดด้านอาหาร}`);

                //ความต้องการพิเศษ
                let card_sop = document.createElement("div");
                card_sop.className = "card_";

                let head_sop = document.createElement("p");
                head_sop.className = "card-head";
                head_sop.innerHTML = `<strong>ความต้องการพิเศษ</strong>`;

                let sop = document.createElement("p");
                sop.className = "card-p";
                let need = '';
                if (student.ความต้องการพิเศษ == '') {
                    need = "-";
                } else {
                    need = student.ความต้องการพิเศษ;
                }
                sop.innerHTML = need;
                
                //ข้อจำกัดด้านการทำกิจกรรม
                let card_pos = document.createElement("div");
                card_pos.className = "card_";

                let head_pos = document.createElement("p");
                head_pos.className = "card-head";
                head_pos.innerHTML = `<strong>ข้อจำกัดด้านการทำกิจกรรม</strong>`;

                let pos = document.createElement("p");
                pos.className = "card-p";
                let limit_activity = '';
                if (student.ข้อจำกัดด้านการทำกิจกรรม == '') {
                    limit_activity = "-";
                } else {
                    limit_activity = student.ข้อจำกัดด้านการทำกิจกรรม;
                }
                pos.innerHTML = limit_activity;
                
                //ถามเพิ่ม
                let card_emer = document.createElement("div");
                card_emer.className = "card_";

                let head_emer = document.createElement("p");
                head_emer.className = "card-head";
                head_emer.innerHTML = `<strong>ความกังวลใจของน้อง</strong>`;

                let emer = document.createElement("p");
                emer.className = "card-p";
                let question = '';
                if (student.ถามเพิ่ม == '') {
                    question = "-";
                } else {
                    question = student.ถามเพิ่ม;
                }
                emer.innerHTML = question;

                //q1
                let card_q1 = document.createElement("div");
                card_q1.className = "card_";

                let head_q1 = document.createElement("p");
                head_q1.className = "card-head";
                head_q1.innerHTML = `<strong>SOP</strong>`;

                let q1 = document.createElement("p");
                q1.className = "card-p";
                q1.innerHTML = `${student.Q1}`;

                //q2
                let card_q2 = document.createElement("div");
                card_q2.className = "card_";

                let head_q2 = document.createElement("p");
                head_q2.className = "card-head";
                head_q2.innerHTML = `<strong>POS</strong>`;

                let q2 = document.createElement("p");
                q2.className = "card-p";
                q2.innerHTML = `${student.Q2}`;

                //q3
                let card_q3 = document.createElement("div");
                card_q3.className = "card_";

                let head_q3 = document.createElement("p");
                head_q3.className = "card-head";
                head_q3.innerHTML = `<strong>ถ้าต้องทำโปรเจคกับเพื่อน แต่มีความคิดเห็นไม่ตรงกันจะทำอย่างไร?</strong>`;

                let q3 = document.createElement("p");
                q3.className = "card-p";
                q3.innerHTML = `${student.Q3}`;

                head_info.appendChild(imgContainer);
                detail_info.appendChild(text_detail_info);
                detail_info.appendChild(table);
                head_info.appendChild(detail_info);
                imgContainer.appendChild(img);
                card.appendChild(heading);
                card.appendChild(line0);
                card.appendChild(head_info);
                // card_sop.appendChild(head_sop);
                // card_sop.appendChild(line1);
                // card_sop.appendChild(sop);
                // card.appendChild(card_sop);
                // card_pos.appendChild(head_pos);
                // card_pos.appendChild(line9);
                // card_pos.appendChild(pos);
                // card.appendChild(card_pos);
                // card_emer.appendChild(head_emer);
                // card_emer.appendChild(line2);
                // card_emer.appendChild(emer);
                // card.appendChild(card_emer);
                std_data.appendChild(card);
                card_q1.appendChild(head_q1);
                card_q1.appendChild(line3);
                card_q1.appendChild(q1);
                card.appendChild(card_q1);
                card_q2.appendChild(head_q2);
                card_q2.appendChild(line4);
                card_q2.appendChild(q2);
                card.appendChild(card_q2);
                card_q3.appendChild(head_q3);
                card_q3.appendChild(line5);
                card_q3.appendChild(q3);
                card.appendChild(card_q3);
            });
        })
        .catch(error => console.error("error", error));