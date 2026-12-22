#include "ft_list.h"

t_list	*ft_list_at(t_list *begin_list, unsigned int nbr)
{
	while (begin_list && nbr--)
		begin_list = begin_list->next;
	return (begin_list);
}

void	ft_list_reverse_fun(t_list *begin_list)
{
	int		size;
	int		i;
	t_list	*a;
	t_list	*b;
	void	*tmp;

	size = 0;
	a = begin_list;
	while (a && ++size)
		a = a->next;
	i = 0;
	while (i < size / 2)
	{
		a = ft_list_at(begin_list, i);
		b = ft_list_at(begin_list, size - 1 - i);
		tmp = a->data;
		a->data = b->data;
		b->data = tmp;
		i++;
	}
}
