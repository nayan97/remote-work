import React from 'react';
import ProjectDetails from '../../components/TaskDetails/ProjectDetails';
import SkillsTags from '../../components/TaskDetails/SkillsTags';
// import Attachments from '../../components/TaskDetails/Attachments';
import Proposals from '../../components/TaskDetails/Proposals';
import SidebarClientInfo from '../../components/TaskDetails/SidebarClientInfo';
import CTAButtons from '../../components/TaskDetails/CTAButtons';
import { useLoaderData } from 'react-router';

const TaskDetail = () => {
  const task = useLoaderData();
    // console.log(task);
    return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        <div className="lg:col-span-2 space-y-6">
       
          <ProjectDetails task={task} />
          <SkillsTags />
          {/* <Attachments /> */}
          <Proposals />
        </div>
        <div className="lg:col-span-1">
          <SidebarClientInfo />
          <CTAButtons />
        </div>
      </div>
    </div>
    );
};

export default TaskDetail;