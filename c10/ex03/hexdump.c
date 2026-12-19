/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   hexdump.c                                          :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: manuel <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/02/03 02:14:34 by manuel            #+#    #+#             */
/*   Updated: 2021/02/04 23:40:07 by manuel           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include "ft.h"

void	print_bytes(t_app *self)
{
	int	i;

	ft_putchar(' ');
	i = 0;
	while (i < 16)
	{
		if (i == 8)
			ft_putchar(' ');
		ft_putchar(' ');
		if (i < self->len)
			put_hex(2, self->line[i]);
		else
			ft_putstr("  ");
		i++;
	}
	ft_putstr("  |");
	i = 0;
	while (i < self->len)
	{
		if (self->line[i] >= ' ' && self->line[i] <= '~')
			ft_putchar(self->line[i]);
		else
			ft_putchar('.');
		i++;
	}
	ft_putstr("|\n");
}

void	print_words(t_app *self)
{
	int	i;

	i = 0;
	while (i < self->len)
	{
		ft_putchar(' ');
		if (i + 1 < self->len)
			put_hex(4, self->line[i] | self->line[i + 1] << 8);
		else
			put_hex(4, self->line[i]);
		i += 2;
	}
	ft_putchar('\n');
}

void	print_line(t_app *self)
{
	if (self->len == 16 && self->have_prev
		&& !memcmp(self->line, self->prev, 16))
	{
		if (!self->starred)
			ft_putstr("*\n");
		self->starred = true;
	}
	else
	{
		self->starred = false;
		put_hex(7 + self->cflag, self->offset);
		if (self->cflag)
			print_bytes(self);
		else
			print_words(self);
	}
	memcpy(self->prev, self->line, 16);
	self->have_prev = true;
	self->offset += self->len;
	self->len = 0;
}

void	feed(t_app *self, char *buf, int size)
{
	int	i;

	i = 0;
	while (i < size)
	{
		self->line[self->len++] = buf[i++];
		if (self->len == 16)
			print_line(self);
	}
}

void	finish(t_app *self)
{
	if (self->len)
		print_line(self);
	if (self->offset)
	{
		put_hex(7 + self->cflag, self->offset);
		ft_putchar('\n');
	}
}
