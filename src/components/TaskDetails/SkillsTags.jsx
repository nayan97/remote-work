import React from 'react';
const skills = [
  {
    name: 'React',

  },


  {
    name: 'Node JS',

  },
  
  {
    name: 'MongoDB',

  },
  
  
  {
    name: 'Tailwind',

  },

];

const SkillsTags = () => {
    return (
        <div>
            <div className="flex flex-wrap gap-2 mt-3">
            {skills.map((skill, i) => (
                <span key={i} className="bg-[#00BF83] text-[#fff] px-3 py-1 rounded-full text-sm">
                {skill.name}
                </span>
            ))}
            </div>
        </div>
    );
};

export default SkillsTags;