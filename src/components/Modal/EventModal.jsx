import React, { useEffect, useState } from "react";

export default function EventModal(props) {
    var isEditMode = props.isEditMode;     //추가인지 수정인지 
    var currentRow = props.currentRow;      // 수정할 row
    var API_BASE = props.API_BASE;

    var [inputId, setInputId] = useState("");
    var [inputTitle, setInputTitle] = useState("");
    var [inputStart, setInputStart] = useState("");
    var [inputEnd, setInputEnd] = useState("");
    var [inputLocation, setInputLocation] = useState("");
    var [inputManagerName, setInputManagerName] = useState("");
    var [inputManagerContact, setInputManagerContact] = useState("");
    var [inputDescription, setInputDescription] = useState("");

    useEffect(function () {
        if (isEditMode && currentRow) {  //수정
            setInputId(currentRow.id || "");
            setInputTitle(currentRow.title || "");
            setInputStart(currentRow.start || "");
            setInputEnd(currentRow.end || "");
            setInputLocation(currentRow.location || "");
            setInputManagerName(currentRow.manager_name || "");
            setInputManagerContact(currentRow.manager_contact || "");
            setInputDescription(currentRow.description || "");
        } else {
            setInputId("");  //추가
            setInputTitle("");
            setInputStart("");
            setInputEnd("");
            setInputLocation("");
            setInputManagerName("");
            setInputManagerContact("");
            setInputDescription("");
        }
    }, [isEditMode, currentRow]);

    function submitForm(e) {
        e.preventDefault();  //새로고침 막기
        var data = {
            title: inputTitle.trim(),
            start: inputStart,
            end: inputEnd,
            location: inputLocation.trim(),
            manager_name: inputManagerName.trim(),
            manager_contact: inputManagerContact.trim(),
            description: inputDescription.trim(),
        };

        if (
            !data.title ||
            !data.start ||
            !data.end ||
            !data.location ||
            !data.manager_name ||
            !data.manager_contact
        ) {
            alert("필수 항목을 모두 입력하세요.");
            return;
        }

        if (isEditMode) {
            fetch(API_BASE + "/" + inputId, {
                method: "PUT",
                headers: { "content-type": "application/json; charset=UTF-8" },
                body: JSON.stringify(data),
            })
                .then(function (res) { return res.json(); })
                .then(function () {
                    alert("수정되었습니다.");
                    props.onSaved();
                })
                .catch(function () {
                    alert("수정 중 오류가 발생했습니다.");
                });
        } else {
            fetch(API_BASE, {
                method: "POST",
                headers: { "content-type": "application/json; charset=UTF-8" },
                body: JSON.stringify(data),
            })
                .then(function (res) { return res.json(); })
                .then(function () {
                    alert("추가되었습니다.");
                    props.onSaved();
                })
                .catch(function () {
                    alert("추가 중 오류가 발생했습니다.");
                });
        }
    }

    return (
        <div className="modal show d-block modal-overlay" tabIndex="-1">
            <div className="modal-dialog modal-lg">
                <form className="modal-content" onSubmit={submitForm}>
                    <div className="modal-header">
                        <h5 className="modal-title">
                            {isEditMode ? "행사 수정 (id: " + inputId + ")" : "행사 추가"}
                        </h5>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={props.onClose}
                        ></button>
                    </div>

                    <div className="modal-body">
                        <input type="hidden" value={inputId} readOnly />

                        <div className="row g-2">
                            <div className="col-12">
                                <label className="form-label">title</label>
                                <input
                                    className="form-control"
                                    value={inputTitle}
                                    onChange={function (e) { setInputTitle(e.target.value); }}
                                    required
                                />
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label">start</label>
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    value={inputStart}
                                    onChange={function (e) { setInputStart(e.target.value); }}
                                    required
                                />
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label">end</label>
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    value={inputEnd}
                                    onChange={function (e) { setInputEnd(e.target.value); }}
                                    required
                                />
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label">location</label>
                                <input
                                    className="form-control"
                                    value={inputLocation}
                                    onChange={function (e) { setInputLocation(e.target.value); }}
                                    required
                                />
                            </div>

                            <div className="col-12 col-md-3">
                                <label className="form-label">manager_name</label>
                                <input
                                    className="form-control"
                                    value={inputManagerName}
                                    onChange={function (e) { setInputManagerName(e.target.value); }}
                                    required
                                />
                            </div>

                            <div className="col-12 col-md-3">
                                <label className="form-label">manager_contact</label>
                                <input
                                    className="form-control"
                                    value={inputManagerContact}
                                    onChange={function (e) { setInputManagerContact(e.target.value); }}
                                    required
                                />
                            </div>

                            <div className="col-12">
                                <label className="form-label">description</label>
                                <input
                                    className="form-control"
                                    value={inputDescription}
                                    onChange={function (e) { setInputDescription(e.target.value); }}
                                />
                            </div>
                        </div>

                        <div className="mt-2 text-muted" style={{ fontSize: "0.85rem" }}>
                            * title / start / end / location / manager_name / manager_contact 는 필수 입력입니다.
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-outline-secondary" onClick={props.onClose} >취소</button>
                        <button type="submit" className="btn btn-primary">저장</button>
                    </div>
                </form>
            </div>
        </div>
    );
}


