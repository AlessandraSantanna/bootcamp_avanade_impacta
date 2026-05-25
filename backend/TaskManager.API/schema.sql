Build started...
Build succeeded.
CREATE TABLE [Tarefas] (
    [Id] int NOT NULL IDENTITY,
    [Titulo] nvarchar(200) NOT NULL,
    [Descricao] nvarchar(1000) NOT NULL,
    [Status] nvarchar(max) NOT NULL DEFAULT N'Pendente',
    [DataCriacao] datetime2 NOT NULL DEFAULT (GETUTCDATE()),
    CONSTRAINT [PK_Tarefas] PRIMARY KEY ([Id])
);
GO



