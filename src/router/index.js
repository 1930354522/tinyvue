import { createRouter, createWebHistory } from 'vue-router'
// import HomeView from '../views/HomeView.vue'
import Pview from '../views/Pview/index.vue' // 外面视窗
import Home from '../views/Home/index.vue' // 主页
import About from '../views/About/index.vue' // 关于我们
import Reg from '../views/Reg/index.vue' // 登录注册
import Report from '../views/Report/index.vue' // 举报系统
import Myintro from '../views/Myintro/index.vue' // 个人简介
import AddImg from '../views/Add/img.vue' // 添加图片
import AddStudent from '../views/Add/student.vue' // 添加学生
import AddTeacher from '../views/Add/teacher.vue' // 添加教师
import AddCourse from '../views/Add/course.vue' // 添加课程
import StudentList from '../views/Student/list.vue' // 学生列表
import StudentEdit from '../views/Student/edit.vue' // 学生信息编辑
import TeacherList from '../views/Teacher/list.vue' // 教师列表
import TeacherEdit from '../views/Teacher/edit.vue' // 教师信息编辑
import CourseList from '../views/Course/list.vue' // 课程列表
import UpdateCourse from '../views/Course/updateCourse.vue' // 更新课程信息
import Leave from '../views/Course/leave.vue' // 请假学生列表
import CourseStudent from '../views/Add/courseStudent.vue' // 添加学生进入课程
import AddTemplateList from '../views/Msg/addTemplateList.vue' // 添加消息模板
import TemplateList from '../views/Msg/templateList.vue' // 查看消息模板
import SentMsg from '../views/Msg/sentMsg.vue' // 推送消息模板
import MsgList from '../views/Msg/msgList.vue' // 推送消息列表
import EditInfo from '../views/Info/editInfo.vue' // 修改个人信息
import IDcardList from '../views/IDcard/list.vue' // 修改个人信息

const routes = [
  {
    path: '/',
    component: Pview,
    children: [
      {
        path: '/home',
        name: 'home',
        component: Home
      },{
        path: '/about',
        name: 'about',
        component: About
      },
      {
        path: '/report',
        name: 'Report',
        component: Report
      },
      {
        path: '/addImg',
        name: 'addImg',
        component: AddImg
      },
      {
        path: '/addStudent',
        name: 'addStudent',
        component: AddStudent
      },
      {
        path: '/studentList',
        name: 'studentList',
        component: StudentList
      },
      {
        path: '/teacherList',
        name: 'teacherList',
        component: TeacherList
      },
      {
        path: '/addTeacher',
        name: 'addTeacher',
        component: AddTeacher
      },
      {
        path: '/addCourse',
        name: 'addCourse',
        component: AddCourse
      },
      {
        path: '/courseList',
        name: 'courseList',
        component: CourseList
      },
      {
        path: '/templateList',
        name: 'templateList',
        component: TemplateList
      },
      {
        path: '/sentMsg',
        name: 'sentMsg',
        component: SentMsg
      },
      {
        path: '/msgList',
        name: 'msgList',
        component: MsgList
      },
      {
        path: '/addTemplateList',
        name: 'addTemplateList',
        component: AddTemplateList
      },
      {
        path: '/editInfo',
        name: 'editInfo',
        component: EditInfo
      }
    ]
  },
  {
    path: '/reg',
    name: 'reg',
    component: Reg
  },
  {
    path: '/myintro',
    name: 'myintro',
    component: Myintro
  },
  {
    path: '/studentEdit',
    name: 'studentEdit',
    component: StudentEdit
  },
  {
    path: '/teacherEdit',
    name: 'teacherEdit',
    component: TeacherEdit
  },
  {
    path: '/leave',
    name: 'leave',
    component: Leave
  },
  {
    path: '/courseStudent',
    name: 'courseStudent',
    component: CourseStudent
  },
  {
    path: '/updateCourse',
    name: 'updateCourse',
    component: UpdateCourse
  },
  {
    path: '/idcardList',
    name: 'idcardList',
    component: IDcardList
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
