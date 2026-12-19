/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_display_file.c                                  :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: manuel <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/28 22:56:38 by manuel            #+#    #+#             */
/*   Updated: 2021/01/30 04:28:25 by manuel           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include "ft.h"

void	put_errno(t_app *self, char *filepath)
{
	ft_puterr(basename(self->name));
	ft_puterr(": ");
	ft_puterr(filepath);
	ft_puterr(": ");
	ft_puterr(strerror(errno));
	ft_puterr("\n");
	self->error = true;
}

void	ft_display_file(t_app *self, char *filepath)
{
	int		size;
	int		fd;
	char	buf[BUF_SIZE];

	fd = open(filepath, O_RDONLY);
	if (fd == -1)
	{
		put_errno(self, filepath);
		return ;
	}
	size = read(fd, buf, BUF_SIZE);
	while (size > 0)
	{
		feed(self, buf, size);
		size = read(fd, buf, BUF_SIZE);
	}
	if (size == -1)
		put_errno(self, filepath);
	close(fd);
}
