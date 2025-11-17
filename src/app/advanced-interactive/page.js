"use client";

import { useState } from "react";
import {
  Button,
  Modal,
  Tabs,
  Collapse,
  Typography,
  List,
  notification,
  message,
  Switch,
  Popconfirm,
} from "antd";

const { Title } = Typography;
const { Panel } = Collapse;

export default function AdvancedInteractive() {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const userInfo = {
    name: "Lionel",
    email: "lionel@example.com",
    role: "Admin",
  };

  const activities = ["Logged in", "Updated profile", "Viewed dashboard"];

  const handleSave = () => {
    notification.success({
      message: "Success",
      description: "User info saved successfully!",
      duration: 2,
    });
    setOpen(false);
  };

  const handleCancel = () => {
    message.warning("Changes were not saved", 2);
    setOpen(false);
  };

  const handleDarkMode = (checked) => {
    setDarkMode(checked);
    message.info(`Dark mode: ${checked ? "ON" : "OFF"}`, 1.5);
  };

  return (
    <div
      style={{
        padding: 40,
        maxWidth: 900,
        margin: "0 auto",
        transition: "0.3s",
        background: darkMode ? "#1e1e1e" : "#fff",
        color: darkMode ? "white" : "black",
        minHeight: "100vh",
      }}
    >
      {/* HEADER SECTION */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Title style={{ color: darkMode ? "white" : "black" }}>
          User Dashboard
        </Title>

        {/* EXTRA FEATURE: Dark Mode */}
        <div>
          <span style={{ marginRight: 10 }}>Dark Mode</span>
          <Switch onChange={handleDarkMode} />
        </div>
      </div>

      <Button type="primary" onClick={() => setOpen(true)}>
        Open User Info
      </Button>

      {/* MODAL SECTION */}
      <Modal
        title="User Information"
        open={open}
        onOk={handleSave}
        onCancel={handleCancel}
        okText="Save"
        cancelText="Cancel"
        style={{ transition: "opacity 0.3s ease" }} // EXTRA: animation
      >
        <Tabs
          defaultActiveKey="1"
          items={[
            {
              key: "1",
              label: "Profile",
              children: (
                <div>
                  <p><b>Name:</b> {userInfo.name}</p>
                  <p><b>Email:</b> {userInfo.email}</p>
                  <p><b>Role:</b> {userInfo.role}</p>
                </div>
              ),
            },
            {
              key: "2",
              label: "Activity",
              children: (
                <List
                  dataSource={activities}
                  renderItem={(item) => <List.Item>{item}</List.Item>}
                />
              ),
            },
          ]}
        />
      </Modal>

      {/* FAQ SECTION */}
      <div style={{ marginTop: 40 }}>
        <Collapse accordion>
          <Panel header="What is this dashboard?" key="1">
            <p>This dashboard displays user information and activity.</p>
          </Panel>
          <Panel header="How do I edit profile?" key="2">
            <p>Click the button above to edit profile info.</p>
          </Panel>
          <Panel header="How do I enable Dark Mode?" key="3">
            <p>Use the switch at the top right corner.</p>
          </Panel>
        </Collapse>
      </div>

      {/* EXTRA FEATURE: Delete with Confirmation */}
      <div style={{ marginTop: 40 }}>
        <Popconfirm
          title="Are you sure you want to delete your account?"
          onConfirm={() => message.error("Account deleted!", 2)}
          okText="Yes"
          cancelText="No"
        >
          <Button danger>Delete Account</Button>
        </Popconfirm>
      </div>
    </div>
  );
}
