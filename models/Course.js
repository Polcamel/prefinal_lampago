module.exports = (sequelize, DataTypes) => {
    const Course = sequelizelize.define("Course",{
       course_id: {
            type: DataTypes.int,
            allowNull: false
        },
        title:{
            type: DataTypes.string,
            allowNull: false
        },
       description:{
            type: DataTypes.string,
            allowNull: false
       },
        units:{
            type: DataTypes.init,
            allowNull: false
        }

    })
    Course.associate = (models) => {
    Course.hasAny(Course)
    }
    return Course
}