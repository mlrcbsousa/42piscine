#include "../driver.h"

#include "ft_list.h"

/* Given with the exercises after the first. */
__attribute__((weak)) t_list	*ft_create_elem(void *data)
{
	t_list	*e = malloc(sizeof(t_list));

	e->data = data;
	e->next = NULL;
	return (e);
}

__attribute__((unused)) static t_list	*from(int n, char **s)
{
	t_list	*head = NULL, **tail = &head;

	for (int i = 0; i < n; i++)
	{
		*tail = ft_create_elem(s[i]);
		tail = &(*tail)->next;
	}
	return (head);
}

__attribute__((unused)) static void	print(const char *label, t_list *l)
{
	printf("%s[", label);
	for (t_list *e = l; e; e = e->next)
		printf(e == l ? "%s" : ", %s", (char *)e->data);
	printf("]\n");
}

__attribute__((unused)) static void	release(t_list *l)
{
	while (l)
	{
		t_list	*n = l->next;

		free(l);
		l = n;
	}
}

void	ft_list_reverse_fun(t_list *begin_list);

int	main(int argc, char **argv)
{
	INPUTS("a", "b", "c", "d", "e");
	for (int n = 0; n <= n_in; n++)
	{
		t_list	*l = from(n, in);
		t_list	*first = l;

		ft_list_reverse_fun(l);
		print("", l);
		if (l != first)
			printf("  (the first element moved)\n");
		release(l);
	}
	return (0);
}
