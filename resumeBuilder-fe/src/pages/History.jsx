import React, { useEffect, useState } from "react";
import { deleteResume, getResume } from "../services/AllApis";
import Swal from "sweetalert2";
import { Button, Col, Row } from "react-bootstrap";
import Preview from "../components/Preview";
import { MdDelete } from "react-icons/md";
import EditComponent from "../components/EditComponent";

const History = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadResume();
  }, []);

  const loadResume = async () => {
    let apiresponse = await getResume();
    if (apiresponse.status == 200) {
      setData(apiresponse.data);
      console.log(apiresponse);
    } else {
      Swal.fire({
        title: "error",
        text: "Somethiing went wrong",
        icon: "error",
      });
    }
  };

  const onDeleteClick = async (id) => {
    let apiresponse = await deleteResume(id);
    if (apiresponse.status == 200) {
      Swal.fire({
        title: "Success",
        text: "successfully deletes",
        icon: "success",
      });
      loadResume();
    } else {
      Swal.fire({
        title: "error",
        text: "Somethiing went wrong in deleting",
        icon: "error",
      });
    }
  };

  return (
    <>
      <h1 className="text-center mt-4">History Page</h1>
      {data.length > 0 ? (
        <Row>
          {data.map((eachResume, index) => (
            <Col md={4} className="mt-5" key={index}>
              
              <div className="d-flex justify-content-end me-5">
                <EditComponent loadResume={loadResume} ResumeData={eachResume}/>
                <MdDelete
                  onClick={() => onDeleteClick(eachResume.id)}
                  className="fs-1 ms-3 text-danger fw-bold"
                />
              </div>

              <Preview resumeData={eachResume} />
            </Col>
          ))}
        </Row>
      ) : (
        <h3>No data found</h3>
      )}
    </>
  );
};

export default History;
