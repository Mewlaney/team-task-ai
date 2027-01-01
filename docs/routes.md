
RAW : 
1 . auth 
 post  api/v1/auth/login  
 post api/v1/auth/signup
 get  api/v1/auth/me
 post  api/v1/auth/logout


 
 2. team  : 
      
  get   api/v1/team -> all team members 
  delete  api/v1/team  -> only team creator 
  post api/v1/team. -> only team creator
  patch api/v1/team  -> only team creator

  3. projects
  get api/v1/project  -> all
  post   api/v1/projects/:teamId  -> only creator
  delete   api/v1/project  -> only creator
 patch api/v1/project  -> only creator


 4. tasks 

get api/v1/tasks  -> all
post   api/v1/tasks  -> all
delete   api/v1/tasks  -> all
patch api/v1/tasks  -> only the task creator and the one who get assigned 


: improved by claude


AUTH
POST   /auth/signup                      anyone  -> done
POST   /auth/login                       anyone -> done
GET    /auth/me                         logged in  --> done
POST   /auth/logout                     logged in --> done


TEAM
POST   /teams                            logged in 
GET    /team/me                   members

PATCH  /teams/:teamId                    owner
DELETE /teams/:teamId                    owner
POST   /teams/:teamId/invite             owner  (new link)
DELETE /teams/:teamId/members/:userId    owner
GET    /invites/:code                    anyone with the link
POST   /invites/:code/join               logged in


PROJECTS
GET    /projects/:teamId           members
POST   /teams/:teamId/projects           owner
PATCH  /projects/:projectId              owner
DELETE /projects/:projectId              owner

TASKS
GET    /projects/:projectId/tasks        members
POST   /projects/:projectId/tasks        members
PATCH  /tasks/:taskId                    task creator, assignee, owner
DELETE /tasks/:taskId                    task creator, owner




